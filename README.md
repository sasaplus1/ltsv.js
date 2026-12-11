# ltsv.js

[LTSV](http://ltsv.org/) parser, formatter, validator and TransformStream

## Installation

### npm

```console
$ npm install ltsv
```

## Usage

### node.js

```js
import * as ltsv from 'ltsv';
```

### Example

```js
ltsv.parse(
  'label1:value1\tlabel2:value2\n' +
    'label1:value1\tlabel2:value2\n' +
    'label1:value1\tlabel2:value2'
);
// [ { label1: 'value1', label2: 'value2' },
//   { label1: 'value1', label2: 'value2' },
//   { label1: 'value1', label2: 'value2' } ]

ltsv.parseLine('label1:value1\tlabel2:value2');
// { label1: 'value1', label2: 'value2' }
ltsv.parseLine('label1:value1\tlabel2:value2\n');
// { label1: 'value1', label2: 'value2' }
ltsv.parseLine('label1:value1\tlabel2:value2\r\n');
// { label1: 'value1', label2: 'value2' }

ltsv.format([
  { label1: 'value1', label2: 'value2' },
  { label1: 'value1', label2: 'value2' },
  { label1: 'value1', label2: 'value2' }
]);
// 'label1:value1\tlabel2:value2\nlabel1:value1\tlabel2:value2\nlabel1:value1\tlabel2:value2'

ltsv.format({ label1: 'value1', label2: 'value2' });
// 'label1:value1\tlabel2:value2'
```

```js
import * as fs from 'node:fs';
import * as ltsv from 'ltsv/nodejs_stream';

const stream = ltsv.createLtsvToJsonStream({
  encoding: 'utf8',
  objectMode: false,
  strict: false
});

// access.log:
// l1:v1\tl2:v2\n
// l1:v1\tl2:v2\n
// l1:v1\tl2:v2\n
fs.createReadStream('./access.log').pipe(stream).pipe(process.stdout);
// {"l1":"v1","l2":"v2"}{"l1":"v1","l2":"v2"}{"l1":"v1","l2":"v2"}
```

## Functions

`*Strict` variants and `{ strict: true }` throw `SyntaxError` when a label or value contains characters not allowed by the LTSV spec.

### `ltsv`

| Function                                                 | Description                                                  |
| -------------------------------------------------------- | ------------------------------------------------------------ |
| `parse(text: string): LtsvRecord[]`                      | Parse LTSV text into an array of records.                    |
| `parseStrict(text: string): LtsvRecord[]`                | Strict version of `parse`.                                   |
| `parseLine(line: string): LtsvRecord`                    | Parse a single LTSV line into a record.                      |
| `parseLineStrict(line: string): LtsvRecord`              | Strict version of `parseLine`.                               |
| `format(data: LtsvRecord \| LtsvRecord[]): string`       | Format a record or records into LTSV text.                   |
| `formatStrict(data: LtsvRecord \| LtsvRecord[]): string` | Strict version of `format`.                                  |
| `stringify(data, options?: { strict: boolean }): string` | Same as `format`, or `formatStrict` with `{ strict: true }`. |
| `isValidLabel(label: string): boolean`                   | Check whether the label is valid.                            |
| `isValidValue(value: string): boolean`                   | Check whether the value is valid.                            |

### `ltsv/nodejs_stream`

| Function                                             | Description                                                     |
| ---------------------------------------------------- | --------------------------------------------------------------- |
| `createLtsvToJsonStream(options?): LtsvToJsonStream` | Create a Node.js `Transform` stream that converts LTSV to JSON. |

Options: `encoding?: BufferEncoding`, `objectMode?: boolean` (push records as objects instead of JSON strings), `strict?: boolean`.

### `ltsv/whatwg_stream`

| Function                                            | Description                                                   |
| --------------------------------------------------- | ------------------------------------------------------------- |
| `createLtsvToJsonStream(options?): TransformStream` | Create a WHATWG `TransformStream` that converts LTSV to JSON. |

Options: `objectMode?: boolean`, `strict?: boolean`.

## License

The MIT license.
