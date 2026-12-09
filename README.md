[Polymer 1.x][po-docs] declarative, composable [state-machines][sm-docs]

- [Usage](#usage)
  - [A flat state machine](#a-flat-state-machine)
  - [A composed state-machine](#a-composed-state-machine)
- [Test](#test)
- [License](#license)

## Usage

1. Import both elements
2. Add a `<state-machine>` & 1+ `<state-transition>`, setting:
3. Add one or more `<state-transition>` as its children, setting it's `from`,  
   `on`, and `to` attributes to sequence the transition.

Example:

```html
<script src="./vendor/polymer/webcomponents.js" shadow="native"></script>
<link rel="import" href="./state-transition.html">
<link rel="import" href="./state-machine.html">

<state-machine initial="idle">
  <state-transition from="idle" on="start" to="running"></state-transition>
</state-machine>
```

### A flat state machine:

```html
<state-machine initial="idle">
  <state-transition from="idle" on="start" to="running"></state-transition>
</state-machine>
```

### A composed state-machine

Definines a composed `status` state:

```html
<state-machine initial="idle">
  <state-transition from="idle" on="start" to="running"></state-transition>

  <state-machine name="running" initial="active">
    <state-transition from="active" on="pause" to="paused"></state-transition>
    <state-transition from="paused" on="resume" to="active"></state-transition>
  </state-machine>
</state-machine>
```

> follows a [composite pattern][cp-docs], allowing arbitrary-depth nesting

## Test

```sh
npm ci && npm t
```

## License

[MIT][mi-lics] - 2026 - [nicholaswmin][gh-auth]

[po-docs]: https://polymer-library.polymer-project.org/1.0/docs
[sm-docs]: https://stately.ai/docs/state-machines-and-statecharts
[mi-lics]: https://opensource.org/license/mit
[gh-auth]: https://github.com/nicholaswmin
