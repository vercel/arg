import arg = require('./index');

function expectType<T>(_value: T): void {}

const result = arg({
	'--present': arg.flag(
		(value: true, _name, previous: number = 0) => previous + Number(value)
	),
	'--flag-list': [arg.flag((value) => value)],
	'--name': (value) => value.toUpperCase(),
	'--count': arg.COUNT,
	'--help': Boolean,
	'--number': [Number]
});

expectType<number | undefined>(result['--present']);
expectType<true[] | undefined>(result['--flag-list']);
expectType<string | undefined>(result['--name']);
expectType<number | undefined>(result['--count']);
expectType<boolean | undefined>(result['--help']);
expectType<number[] | undefined>(result['--number']);

// @ts-expect-error a flag result is the callback result, not its argument
expectType<true | undefined>(result['--present']);

// @ts-expect-error flags receive true instead of a string
arg.flag((value: string) => value);
