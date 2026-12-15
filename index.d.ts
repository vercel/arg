declare function arg<T extends arg.Spec>(
	spec: T,
	options?: arg.Options
): arg.Result<T>;

declare namespace arg {
	export const flagSymbol: unique symbol;

	export function flag<T extends FlagHandler>(
		fn: T
	): T & { [arg.flagSymbol]: true };

	export const COUNT: FlagHandler<number> & { [arg.flagSymbol]: true };

	export type Handler<T = any> = (
		value: string,
		name: string,
		previousValue?: T
	) => T;

	type FlagHandler<T = any> = (
		value: true,
		name: string,
		previousValue?: T
	) => T;

	type FlagOption = Function & { [arg.flagSymbol]: true };

	type OptionHandler = Handler | (FlagHandler & FlagOption);

	export class ArgError extends Error {
		constructor(message: string, code: string);

		code: string;
	}

	export interface Spec {
		[key: string]: string | Handler | FlagOption | [Handler | FlagOption];
	}

	export type Result<T extends Spec> = { _: string[] } & {
		[K in keyof T]?: T[K] extends OptionHandler
			? ReturnType<T[K]>
			: T[K] extends [OptionHandler]
			? Array<ReturnType<T[K][0]>>
			: never;
	};

	export interface Options {
		argv?: string[];
		permissive?: boolean;
		stopAtPositional?: boolean;
	}
}

export = arg;
