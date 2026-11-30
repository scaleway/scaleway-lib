import type { RouteParams } from 'regexparam'
import type { z } from 'zod'
import { generatePath } from '../generatePath'

export type QueryParamsBase = null | Record<string, string | string[] | undefined>

type LinkArgs<RoutePath extends string, QueryParams extends QueryParamsBase> = LinkParamsTuple<
  RouteParams<RoutePath>,
  QueryParams
>
// oxlint-disable-next-line typescript/no-explicit-any
type ZodObjectAny = z.ZodObject<any>
type QueryParamsSchemaBase = ZodObjectAny | undefined

type NilIfEmpty<T> = keyof T extends never ? null | undefined : T

type LinkParamsTuple<Params, QueryParams> = QueryParams extends null
  ? object extends Params
    ? [params?: NilIfEmpty<Params>, queryParams?: null, hash?: string]
    : [params: Params, queryParams?: null, hash?: string]
  : object extends Params
    ? [params?: NilIfEmpty<Params>, queryParams?: QueryParams, hash?: string]
    : [params: Params, queryParams?: QueryParams, hash?: string]

// withSafeQueryParams schemas must take query-param compatible values as INPUT: strings or string arrays — that's what link() writes in the URL.
export type StringValuesRecord = Record<string, string | string[] | undefined>

export type StringValuesSchema<Schema extends ZodObjectAny> =
  z.input<Schema> extends StringValuesRecord
    ? Schema
    : { error: 'query params schemas must take string | string[] values as input' }

type WithSafeQueryParamsFn<Path extends string> = <Schema extends ZodObjectAny>(
  schema: StringValuesSchema<Schema>,
) => RouteObj<Path, z.input<Schema> & StringValuesRecord, Schema>

export type RouteObj<
  Path extends string,
  QueryParams extends QueryParamsBase = null,
  QueryParamsSchema extends QueryParamsSchemaBase | undefined = undefined,
> = {
  withQueryParams: <NewQueryParams extends QueryParamsBase>() => RouteObj<Path, NewQueryParams>

  withSafeQueryParams: WithSafeQueryParamsFn<Path>

  readonly path: Path

  readonly schema: QueryParamsSchema

  link: (...args: LinkArgs<Path & string, QueryParams>) => string
}

export type RouteObjAny = {
  path: string
  // oxlint-disable-next-line typescript/no-explicit-any
  link: (...args: any[]) => string
}

/**
 * Build a query string that supports array values (e.g., ?status=a&status=b)
 */
export function buildQueryString(params: string | Record<string, string | string[] | undefined | null>): string {
  if (typeof params === 'string') {
    return new URLSearchParams(params).toString()
  }
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach(v => {
        searchParams.append(key, v)
      })
    } else if (value !== null && value !== undefined) {
      searchParams.append(key, value)
    }
  })
  return searchParams.toString()
}

function createRouteInternal<
  Path extends string,
  QueryParams extends QueryParamsBase = null,
  QueryParamsSchema extends QueryParamsSchemaBase | undefined = undefined,
>(routePath: Path): RouteObj<Path, QueryParams, QueryParamsSchema> {
  const route: RouteObj<Path, QueryParams, QueryParamsSchema> = {
    link(...args: LinkArgs<Path & string, QueryParams>): string {
      const [params, queryParams, hash] = args
      // generatePath can fail if params are empty,
      // in such case we don't want to crash the page so we return an empty link and send the error to sentry
      try {
        const path = generatePath(routePath as string, params ?? {})
        const qs = queryParams ? buildQueryString(queryParams) : ''
        const query = qs ? `?${qs}` : ''
        const fragment = hash ? `#${hash}` : ''
        return path + query + fragment
      } catch (error) {
        // oxlint-disable-next-line no-console
        console.error(`Failed to generate link for path ${routePath}`, error)
        return '#'
      }
    },
    path: routePath,
    // undefined at creation: the schema is only attached by withSafeQueryParams
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    schema: undefined as QueryParamsSchema,
    withQueryParams() {
      // type-only retyping, no runtime value attached
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion, typescript/no-explicit-any, typescript/no-unsafe-return
      return route as any
    },
    withSafeQueryParams(...args: unknown[]) {
      const [schema] = args
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion, typescript/no-explicit-any, typescript/no-unsafe-return
      return (schema === undefined || schema === null ? route : ({ ...route, schema } as const)) as any
    },
  }

  return route
}

/**
 * @param routePath
 * @returns
 */
export function createRoute<Path extends string, QueryParams extends QueryParamsBase = null>(
  routePath: Path,
): RouteObj<Path, QueryParams> {
  return createRouteInternal<Path, QueryParams>(routePath)
}

export function isRoute(maybeRoute: unknown): maybeRoute is RouteObjAny {
  return (
    typeof maybeRoute === 'object' &&
    maybeRoute !== null &&
    'path' in maybeRoute &&
    'link' in maybeRoute &&
    typeof maybeRoute.path === 'string' &&
    typeof maybeRoute.link === 'function'
  )
}
