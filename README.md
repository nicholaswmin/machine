# State Machine

[Polymer 1.x][po-docs] declarative, composable [state-machines][sm-docs]

## Usage

A normal/flat state machine:

```html
<script src="./vendor/polymer/webcomponents.js" shadow="native"></script>
<link rel="import" href="./state-machine.html">

<state-machine initial="idle">
  <state-transition from="idle" on="start" to="running"></state-transition>
</state-machine>
```

A 1-level deep, nested/composed state machine:

```html
<script src="./vendor/polymer/webcomponents.js" shadow="native"></script>
<link rel="import" href="./state-transition.html">
<link rel="import" href="./state-machine.html">

<state-machine initial="idle">
  <state-transition from="idle" on="start" to="running"></state-transition>

  <state-machine name="running" initial="active">
    <state-transition from="active" on="pause" to="paused"></state-transition>
    <state-transition from="paused" on="resume" to="active"></state-transition>
  </state-machine>
</state-machine>
```

1. Declare state machines by declaing `<state-machine>`, and its transitions as  
   child `<state-transition>` elements.
	- `from="<state>"`
	- `on="<event>"`
	- `to="<state>"`

the state machine element follows a [composite pattern][cp-docs], allowing  
arbitrary-depth nesting into compositions with complex state

## Test

```sh
npm ci && npm t
```

## License

[MIT][mi-lics] - 2026 - [@nicholaswmin][gh-auth]

[po-docs]: https://polymer-library.polymer-project.org/1.0/docs/devguide/feature-overview
[sm-docs]: https://stately.ai/docs/state-machines-and-statecharts
[mi-lics]: https://opensource.org/license/mit
[gh-auth]: https://github.com/nicholaswmin
