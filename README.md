# rpn

Reverse Polish Notation implementation.

## Example

```javascript
import { rpn } from 'rpn';

rpn('3 4 +');
// => 7
```

## Installation

```bash
$ npm install rpn
```

## API

```javascript
import { rpn } from 'rpn';
```

### `rpn(expression: string)`

Evaluates the postfix `expression` and returns the result.
