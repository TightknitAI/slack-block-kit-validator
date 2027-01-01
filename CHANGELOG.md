# Changelog

## [0.1.29](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.28...slack-block-kit-validator-v0.1.29) (2027-01-01)


### Bug Fixes

* **deps:** raise the hono override floor to 4.13.28 (ENG-8052) ([#163](https://github.com/TightknitAI/slack-block-kit-validator/issues/163)) ([2d1f8e3](https://github.com/TightknitAI/slack-block-kit-validator/commit/2d1f8e3e6af03c6cd4ba53853e66c060f0d787e5))
* report unknown __proto__, constructor and prototype keys (ENG-8159) ([#177](https://github.com/TightknitAI/slack-block-kit-validator/issues/177)) ([e7805b6](https://github.com/TightknitAI/slack-block-kit-validator/commit/e7805b6a0308d08ebb631131a5309519bc34caa4))

## [0.1.28](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.27...slack-block-kit-validator-v0.1.28) (2026-12-22)


### Features

* **schema:** accept card slack_icon and a third card button (ENG-8033) ([#161](https://github.com/TightknitAI/slack-block-kit-validator/issues/161)) ([6fd125b](https://github.com/TightknitAI/slack-block-kit-validator/commit/6fd125b70bd98ceebc4411d1d3696e4536544516))

## [0.1.27](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.26...slack-block-kit-validator-v0.1.27) (2026-12-22)


### Features

* **schema:** accept static_select show_search_input and card subtext (ENG-7956) ([#159](https://github.com/TightknitAI/slack-block-kit-validator/issues/159)) ([37f0a7e](https://github.com/TightknitAI/slack-block-kit-validator/commit/37f0a7ee564ecb88f51104be9ef89d97955a9027))

## [0.1.26](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.25...slack-block-kit-validator-v0.1.26) (2026-12-21)


### Features

* **schema:** accept the question block ([#158](https://github.com/TightknitAI/slack-block-kit-validator/issues/158)) ([688d922](https://github.com/TightknitAI/slack-block-kit-validator/commit/688d9229db6017fdc15e93f4f3a800dbb141a57f))


### Bug Fixes

* **deps:** raise @hono/node-server and postal-mime override floors ([#155](https://github.com/TightknitAI/slack-block-kit-validator/issues/155)) ([3d96cb1](https://github.com/TightknitAI/slack-block-kit-validator/commit/3d96cb1e80d32be4bf83ecce308dfcba86dff680))
* **deps:** raise hono, undici and js-yaml override floors ([#153](https://github.com/TightknitAI/slack-block-kit-validator/issues/153)) ([f9397f6](https://github.com/TightknitAI/slack-block-kit-validator/commit/f9397f667c479b73f3e3f426e8148d6f79b44db2))

## [0.1.25](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.24...slack-block-kit-validator-v0.1.25) (2026-12-16)


### Features

* **schema:** accept tag, citation, list_record and salesforce_data_field rich text leaves ([#148](https://github.com/TightknitAI/slack-block-kit-validator/issues/148)) ([bbd0a21](https://github.com/TightknitAI/slack-block-kit-validator/commit/bbd0a2170811e41d93b0bf94b7921b7a8587adea))

## [0.1.24](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.23...slack-block-kit-validator-v0.1.24) (2026-12-03)


### Bug Fixes

* **deps:** override cross-spawn to ^7.1.2 ([#143](https://github.com/TightknitAI/slack-block-kit-validator/issues/143)) ([de16e75](https://github.com/TightknitAI/slack-block-kit-validator/commit/de16e750f19acafc769db123ccb9b0416cb915e1))

## [0.1.23](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.22...slack-block-kit-validator-v0.1.23) (2026-11-12)


### Features

* **schema:** accept Slack's mention, canvas and file rich text leaves ([#142](https://github.com/TightknitAI/slack-block-kit-validator/issues/142)) ([3492979](https://github.com/TightknitAI/slack-block-kit-validator/commit/34929794ececd6e751f0ccd5e77cf80bca554f43))


### Bug Fixes

* **worker:** serve /openapi.json with the shared CORS and security headers ([#139](https://github.com/TightknitAI/slack-block-kit-validator/issues/139)) ([dabf20f](https://github.com/TightknitAI/slack-block-kit-validator/commit/dabf20fbe0b787481a9c3a9714adcd296898bff2))

## [0.1.22](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.21...slack-block-kit-validator-v0.1.22) (2026-10-31)


### Features

* allow raw_number cells in the table block (ENG-6502) ([#128](https://github.com/TightknitAI/slack-block-kit-validator/issues/128)) ([24d1337](https://github.com/TightknitAI/slack-block-kit-validator/commit/24d133723ef1a8b163bb0d45283f4130210ec89b))
* support the layout and auth_provider blocks (ENG-6734) ([#135](https://github.com/TightknitAI/slack-block-kit-validator/issues/135)) ([d53495c](https://github.com/TightknitAI/slack-block-kit-validator/commit/d53495c255ff74d9ed3d198b3fb410a0a2f9dd1d))

## [0.1.21](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.20...slack-block-kit-validator-v0.1.21) (2026-10-19)


### Bug Fixes

* narrow element-union errors to the element's own kind ([#119](https://github.com/TightknitAI/slack-block-kit-validator/issues/119)) ([a78fb90](https://github.com/TightknitAI/slack-block-kit-validator/commit/a78fb908face582a487f74e847788d845c7432b6))

## [0.1.20](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.19...slack-block-kit-validator-v0.1.20) (2026-10-17)


### Features

* **schema:** add min_lines and max_lines to rich_text_input element ([#116](https://github.com/TightknitAI/slack-block-kit-validator/issues/116)) ([38e94b5](https://github.com/TightknitAI/slack-block-kit-validator/commit/38e94b57bc1d542485777f0d3c966e420b82df13))

## [0.1.19](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.18...slack-block-kit-validator-v0.1.19) (2026-10-13)


### Features

* support data_table action_cell cells and up to 200 data rows ([#114](https://github.com/TightknitAI/slack-block-kit-validator/issues/114)) ([dd2749b](https://github.com/TightknitAI/slack-block-kit-validator/commit/dd2749b79044265440af5787f2ba133e4ff25c95))

## [0.1.18](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.17...slack-block-kit-validator-v0.1.18) (2026-10-11)


### Bug Fixes

* precompile validateBlockKit so it never generates code at runtime ([#112](https://github.com/TightknitAI/slack-block-kit-validator/issues/112)) ([2d780f2](https://github.com/TightknitAI/slack-block-kit-validator/commit/2d780f276a477f4cbb76fa0a8b855a24e4e5c97f))

## [0.1.17](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.16...slack-block-kit-validator-v0.1.17) (2026-10-01)


### Bug Fixes

* allow container, data_table and data_visualization on home tabs; accept container rich_text_title and has_header_divider ([#107](https://github.com/TightknitAI/slack-block-kit-validator/issues/107)) ([c71a86d](https://github.com/TightknitAI/slack-block-kit-validator/commit/c71a86da64d616e7a260aacdf2cf841a9dadf971))

## [0.1.16](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.15...slack-block-kit-validator-v0.1.16) (2026-09-01)


### Bug Fixes

* **worker:** enforce the MCP body cap on actual bytes ([#88](https://github.com/TightknitAI/slack-block-kit-validator/issues/88)) ([d5722c2](https://github.com/TightknitAI/slack-block-kit-validator/commit/d5722c279ce853f6be9cef52be544d5124753ff2))

## [0.1.15](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.14...slack-block-kit-validator-v0.1.15) (2026-09-01)


### Bug Fixes

* **security:** update vulnerable transitive packages ([#81](https://github.com/TightknitAI/slack-block-kit-validator/issues/81)) ([94efb41](https://github.com/TightknitAI/slack-block-kit-validator/commit/94efb4124e02aaaa7916a4bdd267f9ddfd525f6b))

## [0.1.14](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.13...slack-block-kit-validator-v0.1.14) (2026-09-01)


### Bug Fixes

* **deps:** remediate high-severity transitive vulnerabilities ([#79](https://github.com/TightknitAI/slack-block-kit-validator/issues/79)) ([b50a8c8](https://github.com/TightknitAI/slack-block-kit-validator/commit/b50a8c8e4f80a2f689cab5fc1f005becb54bf331))
* **validator:** bound the data_visualization consistency checks ([#86](https://github.com/TightknitAI/slack-block-kit-validator/issues/86)) ([837a96c](https://github.com/TightknitAI/slack-block-kit-validator/commit/837a96c6358eab104a62c98a47ab3a0c013dec6b))

## [0.1.13](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.12...slack-block-kit-validator-v0.1.13) (2026-08-04)


### Bug Fixes

* flag duplicate action_id within a block ([#67](https://github.com/TightknitAI/slack-block-kit-validator/issues/67)) ([9e78182](https://github.com/TightknitAI/slack-block-kit-validator/commit/9e78182cf80c3c89141a5727ada69f88bc055a89))

## [0.1.12](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.11...slack-block-kit-validator-v0.1.12) (2026-08-03)


### Bug Fixes

* **deps:** remediate Vanta/Dependabot medium advisories (ENG-5578) ([#64](https://github.com/TightknitAI/slack-block-kit-validator/issues/64)) ([7e30b98](https://github.com/TightknitAI/slack-block-kit-validator/commit/7e30b9841c4f4e6af73d4c7e46d34cd45798d70f))

## [0.1.11](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.10...slack-block-kit-validator-v0.1.11) (2026-07-22)


### Bug Fixes

* **deps:** pin fast-uri to patched ^3.1.4 to clear host-confusion advisories ([#62](https://github.com/TightknitAI/slack-block-kit-validator/issues/62)) ([7b32635](https://github.com/TightknitAI/slack-block-kit-validator/commit/7b32635eca8bfc9346afc4cd91ce46d3fe260ab3))


### Reverts

* add response-only metadata fields to image elements and blocks ([#57](https://github.com/TightknitAI/slack-block-kit-validator/issues/57)) ([#58](https://github.com/TightknitAI/slack-block-kit-validator/issues/58)) ([52e7f86](https://github.com/TightknitAI/slack-block-kit-validator/commit/52e7f86af842eff102ffa85a56095613814a349b))

## [0.1.10](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.9...slack-block-kit-validator-v0.1.10) (2026-07-01)


### Features

* add data_table block support and surface-rule drift check (ENG-5108) ([#55](https://github.com/TightknitAI/slack-block-kit-validator/issues/55)) ([68ba572](https://github.com/TightknitAI/slack-block-kit-validator/commit/68ba572eb2232ca5f40ba07794d2d852206bbe41))

## [0.1.9](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.8...slack-block-kit-validator-v0.1.9) (2026-06-29)


### Features

* support the new container block ([#52](https://github.com/TightknitAI/slack-block-kit-validator/issues/52)) ([cbce02c](https://github.com/TightknitAI/slack-block-kit-validator/commit/cbce02cb45d96511f46336e13ad014c1c02b86e9))


### Bug Fixes

* **ci:** run release-please with a dedicated token ([#50](https://github.com/TightknitAI/slack-block-kit-validator/issues/50)) ([a49202c](https://github.com/TightknitAI/slack-block-kit-validator/commit/a49202c34df6d1d9bbf94c974831068f7729cd1e))
* **ci:** use default GITHUB_TOKEN for release-please ([#53](https://github.com/TightknitAI/slack-block-kit-validator/issues/53)) ([50d204e](https://github.com/TightknitAI/slack-block-kit-validator/commit/50d204e8b2e511ebcd34f6f6e6fab4128fd15141))

## [0.1.8](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.7...slack-block-kit-validator-v0.1.8) (2026-06-16)


### Features

* support the new data_visualization block ([#48](https://github.com/TightknitAI/slack-block-kit-validator/issues/48)) ([88f4d7a](https://github.com/TightknitAI/slack-block-kit-validator/commit/88f4d7ae86e444c16e2fd435349cda2350583ef0))


### Bug Fixes

* **ci:** only run publish step on actual release ([#43](https://github.com/TightknitAI/slack-block-kit-validator/issues/43)) ([91db29f](https://github.com/TightknitAI/slack-block-kit-validator/commit/91db29f0a14098e14203f93b429e959963a17200))

## [0.1.7-alpha.1](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.6-alpha.1...slack-block-kit-validator-v0.1.7-alpha.1) (2026-05-20)


### Bug Fixes

* **ci:** configure npm registry-url so publish can authenticate ([#32](https://github.com/TightknitAI/slack-block-kit-validator/issues/32)) ([58087de](https://github.com/TightknitAI/slack-block-kit-validator/commit/58087de69ad5a0ae53beca1b3f4e5b7947555d32))

## [0.1.6-alpha.1](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.5-alpha.1...slack-block-kit-validator-v0.1.6-alpha.1) (2026-05-20)


### Bug Fixes

* **readme:** point Try-it-live links at the working demo URL ([#29](https://github.com/TightknitAI/slack-block-kit-validator/issues/29)) ([22ed35b](https://github.com/TightknitAI/slack-block-kit-validator/commit/22ed35bfb93c5b943463ef4cd9a9fe050c157836))

## [0.1.5-alpha.1](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.4-alpha.1...slack-block-kit-validator-v0.1.5-alpha.1) (2026-05-20)


### Bug Fixes

* **ci:** inline publish into release-please workflow ([#27](https://github.com/TightknitAI/slack-block-kit-validator/issues/27)) ([321ed63](https://github.com/TightknitAI/slack-block-kit-validator/commit/321ed63880291f914b6672d6bb94ae0abacdcd27))

## [0.1.4-alpha.1](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.3-alpha.1...slack-block-kit-validator-v0.1.4-alpha.1) (2026-05-19)


### Features

* add Cloudflare Worker hosting validator as public API + MCP server ([#24](https://github.com/TightknitAI/slack-block-kit-validator/issues/24)) ([8cdad20](https://github.com/TightknitAI/slack-block-kit-validator/commit/8cdad2040dc7f0bd39cf91d9e29a2f0a0224db74))

## [0.1.3-alpha.1](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.2-alpha.1...slack-block-kit-validator-v0.1.3-alpha.1) (2026-05-19)


### Features

* **demo:** surface tabs, richer examples, light/dark mode ([#21](https://github.com/TightknitAI/slack-block-kit-validator/issues/21)) ([7f721e7](https://github.com/TightknitAI/slack-block-kit-validator/commit/7f721e77be73ac393aa1a5accb378b51bb2ead62))


### Bug Fixes

* **demo:** swap hand-rolled SVG icons for Lucide paths ([#23](https://github.com/TightknitAI/slack-block-kit-validator/issues/23)) ([3c70081](https://github.com/TightknitAI/slack-block-kit-validator/commit/3c7008106e5c508bf4829d86675bac4d2327a1de))

## [0.1.2-alpha.1](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.1-alpha.1...slack-block-kit-validator-v0.1.2-alpha.1) (2026-05-18)


### Features

* **demo:** live playground at slack-block-kit-validator.tightknit.dev ([#16](https://github.com/TightknitAI/slack-block-kit-validator/issues/16)) ([e07cea6](https://github.com/TightknitAI/slack-block-kit-validator/commit/e07cea65dbcfb4068d66d5e7c4aea4e966ab4bdf))


### Bug Fixes

* **demo:** unify header logo with favicon ([#20](https://github.com/TightknitAI/slack-block-kit-validator/issues/20)) ([8443d45](https://github.com/TightknitAI/slack-block-kit-validator/commit/8443d455de356427707bf316157793bffb6a2f28))

## [0.1.1-alpha.1](https://github.com/TightknitAI/slack-block-kit-validator/compare/slack-block-kit-validator-v0.1.0-alpha.1...slack-block-kit-validator-v0.1.1-alpha.1) (2026-05-15)


### Bug Fixes

* exports order, release-please manifest drift, missing dependabot config ([#7](https://github.com/TightknitAI/slack-block-kit-validator/issues/7)) ([b18ecb6](https://github.com/TightknitAI/slack-block-kit-validator/commit/b18ecb6435c6a8562e82cc6ceb54f855574df61e))

## Changelog
