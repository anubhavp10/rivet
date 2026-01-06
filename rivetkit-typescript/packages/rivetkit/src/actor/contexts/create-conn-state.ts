import type { AnyDatabaseProvider } from "../database";
import type { ActorDefinition, AnyActorDefinition } from "../definition";
import { ConnInitContext } from "./base/conn-init";

/**
 * Context for the createConnState lifecycle hook.
 * Called to initialize connection-specific state when a connection is created.
 */
export class CreateConnStateContext<
	TState,
	TVars,
	TInput,
	TDatabase extends AnyDatabaseProvider,
> extends ConnInitContext<TState, TVars, TInput, TDatabase> {}

export type CreateConnStateContextOf<AD extends AnyActorDefinition> =
	AD extends ActorDefinition<
		infer S,
		any,
		any,
		infer V,
		infer I,
		infer DB extends AnyDatabaseProvider,
		any
	>
		? CreateConnStateContext<S, V, I, DB>
		: never;
