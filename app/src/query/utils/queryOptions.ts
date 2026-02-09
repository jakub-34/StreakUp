/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  QueryKey,
  UseQueryOptions as ReactUseQueryOptions,
  UndefinedInitialDataOptions,
  UseBaseQueryOptions,
} from '@tanstack/react-query';
import { Merge } from 'type-fest';

export type UseQueryOptions<
  QueryFnData = unknown,
  Error = unknown,
  ReturnData = QueryFnData,
  Key extends QueryKey = QueryKey,
> = Omit<ReactUseQueryOptions<QueryFnData, Error, ReturnData, Key>, 'queryKey' | 'queryFn'>;

export type QueryOptions<
  ReturnData = unknown,
  Parameters extends {} = any,
  Key extends QueryKey | Record<string, unknown> = Parameters,
> = UseQueryOptions<
  ReturnData,
  unknown,
  ReturnData,
  Key extends string
    ? string
    : Key extends unknown[]
      ? Merge<[string], Key> | Merge<[string, string], Key>
      : Key extends Record<string, unknown>
        ? [string, Key] | [string, string, Key]
        : Key
> &
  Parameters;

export type QueryCreator<
  ReturnData = unknown,
  Params extends {} = any,
  Error = unknown,
  Key extends QueryKey | Record<string, unknown> = Params,
> = (
  params: Omit<
    UseBaseQueryOptions<ReturnData, unknown, ReturnData, any>,
    'queryKey' | 'queryFn' | 'placeholderData' | 'initialData' | 'persister'
  > &
    Params
) => UndefinedInitialDataOptions<
  ReturnData,
  Error,
  ReturnData,
  Key extends string
    ? string
    : Key extends unknown[]
      ? Merge<[string], Key> | Merge<[string, string], Key>
      : Key extends Record<string, unknown>
        ? [string, Key] | [string, string, Key]
        : Key
>;
