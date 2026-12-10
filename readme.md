jsonqa2md
=======

Cli to convert json QA documents into markdown.

Run `node jsonqa2md` in a javascript github repo, it will generate markdown files
that can be integrated in a jsdoc documentation. See the demo files of this repo for example input/output.

Default input:
- `package.json`: json package description
- `resources/doc/user-stories.json`: json requirements as a list of
`{id, name, group, description}`
- `build/test-results.json`: json tests results as output by [karma-json-reporter](https://www.npmjs.com/package/karma-json-reporter) or Vitest [json-reporter](https://vitest.dev/guide/reporters.html#json-reporter)

Test descriptions must make a reference to a requirement. They should be in the
form of: `Add zero - #JQ2MD-001 Add two numbers` ([name] - [requirement key] [requirement name]).

For Vitest results, each test links to its file in the clean-jsdoc-theme source viewer
(`/source/<file path>/`). Set the Vitest `includeTaskLocation` option to get the test line
in the link (`#L<line>`). The file path is taken relative to the working directory, which
must be the common root of the documented files. Karma results have no file, so no link.

Default output:
- `resources/doc/tutorials/user-stories.md`: with warnings for duplicate keys and/or names
- `resources/doc/tutorials/test-results.md`: with a traceability list to see tested requirements

Typical workflow:
```sh
# run tests to generate test results
yarn run test-vitest
# convert json to md
node jsonqa2md
# integrate in documentation
yarn run doc-vitest
# serve doc
npx serve build/doc
```

Inspired from https://github.com/davidahouse/junit-to-md
