import type { RouteParams } from 'regexparam'
import type { z } from 'zod'
import { generatePath } from '../generatePath'

// query-param compatible values are:
// strings or string arrays — that is what the URL holds and what link() writes.
export type StringValuesRecord = Record<string, string | string[] | undefined>

export type QueryParamsBase = StringValuesRecord | null

type LinkArgs<RoutePath extends string, QueryParams extends QueryParamsBase> = LinkParamsTuple<
  RouteParams<RoutePath>,
  QueryParams
>

type QueryParamsSchemaBase = z.ZodObject<z.ZodRawShape> | undefined

type NilIfEmpty<T> = keyof T extends never ? null | undefined : T

type LinkParamsTuple<Params, QueryParams> = QueryParams extends null
  ? object extends Params
    ? [params?: NilIfEmpty<Params>, queryParams?: null, hash?: string]
    : [params: Params, queryParams?: null, hash?: string]
  : object extends Params
    ? [params?: NilIfEmpty<Params>, queryParams?: QueryParams, hash?: string]
    : [params: Params, queryParams?: QueryParams, hash?: string]

export type StringValuesSchema<Schema extends z.ZodObject<z.ZodRawShape>> =
  z.input<Schema> extends StringValuesRecord
    ? Schema
    : { error: 'query params schemas must take string | string[] values as input' }

export type RouteObj<
  Path extends string,
  QueryParams extends QueryParamsBase = null,
  QueryParamsSchema extends QueryParamsSchemaBase | undefined = undefined,
> = {
  withQueryParams: <NewQueryParams extends QueryParamsBase>() => RouteObj<Path, NewQueryParams>

  withSafeQueryParams: <Schema extends z.ZodObject<z.ZodRawShape>>(
    schema: StringValuesSchema<Schema>,
  ) => SafeRouteObj<Path, Schema>

  readonly path: Path

  readonly schema: QueryParamsSchema

  link: (...args: LinkArgs<Path & string, QueryParams>) => string
}

/**
 * A route created by `withSafeQueryParams`: `link()` takes exactly the schema's input
 * keys, with no index signature — a typo'd query param key is a compile error, and the
 * runtime object is a plain RouteObj carrying `schema`.
 */
export type SafeRouteObj<Path extends string, Schema extends z.ZodObject<z.ZodRawShape>> = Omit<
  RouteObj<Path, z.input<Schema> & StringValuesRecord, Schema>,
  'link' | 'withSafeQueryParams'
> & {
  withSafeQueryParams: <NewSchema extends z.ZodObject<z.ZodRawShape>>(
    schema: StringValuesSchema<NewSchema>,
  ) => SafeRouteObj<Path, NewSchema>

  link: (...args: LinkParamsTuple<RouteParams<Path & string>, z.input<Schema>>) => string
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
      return { ...route, schema } as any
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
