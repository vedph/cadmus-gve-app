# CadmusPartGveSnapshot

This library was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.0.0.

## Hints Preview

When editing the value of feature `r_hints`, the snapshot editor shows the SVG of each hint. The SVG codes are got from the `hints` in the backend settings for this part (`it.vedph.gve.snapshot`, or `it.vedph.gve.snapshot_ROLE` for a part with a role), the same used for rendition: so there is nothing else to configure when adding or changing a hint there. The list of hints to pick from is in thesaurus `snapshot-feat-values`, under entries with ID `r_hints:HINTID`.

## Code scaffolding

Run `ng generate component component-name --project cadmus-part-gve-snapshot` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module --project cadmus-part-gve-snapshot`.
> Note: Don't forget to add `--project cadmus-part-gve-snapshot` or else it will be added to the default project in your `angular.json` file. 

## Build

Run `ng build cadmus-part-gve-snapshot` to build the project. The build artifacts will be stored in the `dist/` directory.

## Publishing

After building your library with `ng build cadmus-part-gve-snapshot`, go to the dist folder `cd dist/cadmus-part-gve-snapshot` and run `npm publish`.

## Running unit tests

Run `ng test cadmus-part-gve-snapshot` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
