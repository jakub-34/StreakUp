import { UseMutationOptions as ReactUseMutationOptions } from '@tanstack/react-query';

export type UseMutationOptions<
  Parameters = void,
  Data = unknown,
  Error = unknown,
  Context = unknown,
> = Omit<ReactUseMutationOptions<Data, Error, Parameters, Context>, 'mutationKey' | 'mutationFn'>;
