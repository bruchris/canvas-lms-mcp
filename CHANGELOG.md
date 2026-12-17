# Changelog

## [2.12.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.12.0...canvas-lms-mcp-v2.12.1) (2026-12-17)


### CI/CD

* **audit:** close the tracking issue after a clean audit ([#530](https://github.com/bruchris/canvas-lms-mcp/issues/530)) ([a35adf8](https://github.com/bruchris/canvas-lms-mcp/commit/a35adf82501305ac878d9ab78085103bb800f307))

## [2.12.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.11.2...canvas-lms-mcp-v2.12.0) (2026-12-17)


### Features

* **content-migrations:** add update_content_migration to continue selective imports (gh-517) ([#518](https://github.com/bruchris/canvas-lms-mcp/issues/518)) ([e756a4e](https://github.com/bruchris/canvas-lms-mcp/commit/e756a4e72b5d13bb518c3e51c2d9567297f3168c))
* **student:** expose submission include options on get_my_submissions ([#506](https://github.com/bruchris/canvas-lms-mcp/issues/506)) ([4bd32fb](https://github.com/bruchris/canvas-lms-mcp/commit/4bd32fb13885e776a9dabef39f8e9326e97cd537))


### Miscellaneous

* **deps:** bump googleapis/release-please-action from 5.0.0 to 5.0.2 ([#522](https://github.com/bruchris/canvas-lms-mcp/issues/522)) ([46197db](https://github.com/bruchris/canvas-lms-mcp/commit/46197dbe11bbed8521c161bbf17024d1501c9cb5))


### Documentation

* **readme:** add Glama backlink badge ([#515](https://github.com/bruchris/canvas-lms-mcp/issues/515)) ([0a94b05](https://github.com/bruchris/canvas-lms-mcp/commit/0a94b055a95fe5574fc3d8ea13dc70ed8bdbaf1b))

## [2.11.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.11.1...canvas-lms-mcp-v2.11.2) (2026-12-17)


### Bug Fixes

* **client:** drop an /api/v1 suffix from the Canvas base URL (gh-511 follow-up) ([9e90c22](https://github.com/bruchris/canvas-lms-mcp/commit/9e90c224ef2224a4a11817f52401e8545681564c))
* **client:** land gh-511 and drop an /api/v1 suffix from saved base URLs ([590b338](https://github.com/bruchris/canvas-lms-mcp/commit/590b338d1a12aec74f06e4883853bc7ffa3d97d7))
* **deps:** bump qs override floor to ^6.16.1 (GHSA-6pq8-jhm2-2vcw) ([#504](https://github.com/bruchris/canvas-lms-mcp/issues/504)) ([830c8fd](https://github.com/bruchris/canvas-lms-mcp/commit/830c8fdc6d26f1ea322c92a303f4d8c429bd7402))
* **deps:** resolve remaining pnpm audit advisories (gh-509) ([#514](https://github.com/bruchris/canvas-lms-mcp/issues/514)) ([9d2d5ff](https://github.com/bruchris/canvas-lms-mcp/commit/9d2d5ff7396ef88b17e64543a2502218b5fbbf39))
* **docs:** add missing tools to README inventory table and guard membership ([#502](https://github.com/bruchris/canvas-lms-mcp/issues/502)) ([7c3c3b2](https://github.com/bruchris/canvas-lms-mcp/commit/7c3c3b2f36d7172c1631346ed6123cadb159c208))
* **init:** save Canvas base URL without /api/v1 ([deec682](https://github.com/bruchris/canvas-lms-mcp/commit/deec682a3f0c4468dd6b1be5dd700583558c937c))
* **modules:** keep items with no published field in published-only course structure (gh-520) ([#525](https://github.com/bruchris/canvas-lms-mcp/issues/525)) ([46f383c](https://github.com/bruchris/canvas-lms-mcp/commit/46f383c52fcd7b2866959994e7ea141816ff1cab))
* **new-quizzes:** item title is silently dropped on true-false, essay, matching and numeric ([#505](https://github.com/bruchris/canvas-lms-mcp/issues/505)) ([e72b37c](https://github.com/bruchris/canvas-lms-mcp/commit/e72b37c47e8731a92b57bf6606160d8757a11c29))
* **pseudonym:** close name leaks in get_user, outcomes and appointment groups; add per-tool fixture sweep ([#507](https://github.com/bruchris/canvas-lms-mcp/issues/507)) ([2e0b78c](https://github.com/bruchris/canvas-lms-mcp/commit/2e0b78c7c1aa3aecdae235ac172c4631deca4764))


### Miscellaneous

* **deps-dev:** bump the dev-dependencies group across 1 directory with 8 updates ([#523](https://github.com/bruchris/canvas-lms-mcp/issues/523)) ([a4f6960](https://github.com/bruchris/canvas-lms-mcp/commit/a4f6960a0d8ef0a73e17ee4638d616af0add3bb5))
* **deps:** bump actions/setup-node from 7.1.0 to 7.2.0 ([#519](https://github.com/bruchris/canvas-lms-mcp/issues/519)) ([c547015](https://github.com/bruchris/canvas-lms-mcp/commit/c5470158506ad6538ea4d24f79c029e2aed215b5))
* **docs:** remove outreach drafts from the repo ([#527](https://github.com/bruchris/canvas-lms-mcp/issues/527)) ([0a40b44](https://github.com/bruchris/canvas-lms-mcp/commit/0a40b447b9c5438966046588e1a301a90eb169d6))


### Documentation

* **readme:** credit crslade for the init base URL fix (gh-511) ([7437c77](https://github.com/bruchris/canvas-lms-mcp/commit/7437c771e75febe2664a00f20ada773a83c82a1a))


### CI/CD

* **release:** open release PRs with a GitHub App token and document the release path (gh-503) ([#526](https://github.com/bruchris/canvas-lms-mcp/issues/526)) ([880f901](https://github.com/bruchris/canvas-lms-mcp/commit/880f90171eb3dea6b8e229dbc46317e782b931e5))
* **sla:** stop bot activity from hiding SLA breaches (gh-508) ([#528](https://github.com/bruchris/canvas-lms-mcp/issues/528)) ([f2111ef](https://github.com/bruchris/canvas-lms-mcp/commit/f2111ef9956d4f09000ea12995239a1df1427ad3))

## [2.11.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.11.0...canvas-lms-mcp-v2.11.1) (2026-10-27)


### Miscellaneous

* **deps:** bump @modelcontextprotocol/sdk from 1.32.1 to 1.32.2 ([#493](https://github.com/bruchris/canvas-lms-mcp/issues/493)) ([632af5b](https://github.com/bruchris/canvas-lms-mcp/commit/632af5ba3ccea62adfb410f53752dd2d9e1fbbd0))

## [2.11.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.10.0...canvas-lms-mcp-v2.11.0) (2026-10-27)


### Features

* **new-quizzes:** add ordering items ([#499](https://github.com/bruchris/canvas-lms-mcp/issues/499)) ([7e05a15](https://github.com/bruchris/canvas-lms-mcp/commit/7e05a15596f2aabceedae9394e4c72119984b5cf))
* **new-quizzes:** add rich-fill-blank items ([#498](https://github.com/bruchris/canvas-lms-mcp/issues/498)) ([42a83a9](https://github.com/bruchris/canvas-lms-mcp/commit/42a83a951544c15e15fa72b01fbb19b95e79e270))
* **new-quizzes:** add scoped quiz settings ([#495](https://github.com/bruchris/canvas-lms-mcp/issues/495)) ([d71edb3](https://github.com/bruchris/canvas-lms-mcp/commit/d71edb3a790422c22b6e5228f4fbefc3fb37e829))


### Bug Fixes

* **deps:** resolve pnpm audit advisories ([#500](https://github.com/bruchris/canvas-lms-mcp/issues/500)) ([8e9f5b0](https://github.com/bruchris/canvas-lms-mcp/commit/8e9f5b0c1370d18f81a13993db79274dd4e391e0))


### Documentation

* **readme:** credit algorithm0r for multi-answer New Quiz items ([#492](https://github.com/bruchris/canvas-lms-mcp/issues/492)) ([#496](https://github.com/bruchris/canvas-lms-mcp/issues/496)) ([fdd3f3d](https://github.com/bruchris/canvas-lms-mcp/commit/fdd3f3dfc7aa406cd66a199286c16c5faa1a37f2))

## [2.10.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.9.3...canvas-lms-mcp-v2.10.0) (2026-10-27)


### Features

* **new-quizzes:** add multi-answer (select all that apply) items ([dbcc1c9](https://github.com/bruchris/canvas-lms-mcp/commit/dbcc1c98b75861cfab4f0b486d58bd4959c83f11)), closes [#485](https://github.com/bruchris/canvas-lms-mcp/issues/485)
* **new-quizzes:** add multi-answer items ([#492](https://github.com/bruchris/canvas-lms-mcp/issues/492)) ([dbcc1c9](https://github.com/bruchris/canvas-lms-mcp/commit/dbcc1c98b75861cfab4f0b486d58bd4959c83f11))

## [2.9.3](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.9.2...canvas-lms-mcp-v2.9.3) (2026-10-26)


### Bug Fixes

* **canvas:** harden file-upload confirm redirect to exact-origin validation ([#491](https://github.com/bruchris/canvas-lms-mcp/issues/491)) ([2833496](https://github.com/bruchris/canvas-lms-mcp/commit/2833496ee3f14632ac17ab69a2085d6ce2b560d1))
* **new-quizzes:** send Canvas's documented item wire shapes ([#487](https://github.com/bruchris/canvas-lms-mcp/issues/487)) ([5d28c72](https://github.com/bruchris/canvas-lms-mcp/commit/5d28c727c1b31f1c0cd612b154932e7e0692bcae))

## [2.9.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.9.1...canvas-lms-mcp-v2.9.2) (2026-10-26)


### Bug Fixes

* **canvas:** normalize field-keyed Canvas error bodies ([#486](https://github.com/bruchris/canvas-lms-mcp/issues/486)) ([ba3496b](https://github.com/bruchris/canvas-lms-mcp/commit/ba3496b4096c17e9bd05b69c139b377dc0da373b))

## [2.9.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.9.0...canvas-lms-mcp-v2.9.1) (2026-10-23)


### Bug Fixes

* **deps:** clear GHSA-rxp7-6hxx-x8q5 via ip-address 10.7.4 lockfile bump (BRU-3147) ([#481](https://github.com/bruchris/canvas-lms-mcp/issues/481)) ([a3c7ed4](https://github.com/bruchris/canvas-lms-mcp/commit/a3c7ed4b07bc9833dd3f0584ffd41c8410b222d5))
* **modules:** recover oversized-module item undercount in getCourseStructure, check_course_setup (BRU-3145) ([#484](https://github.com/bruchris/canvas-lms-mcp/issues/484)) ([fa66e05](https://github.com/bruchris/canvas-lms-mcp/commit/fa66e05132dafd4595dc0a6a28921c3bc5eb2c2d))


### Documentation

* **readme:** credit [#436](https://github.com/bruchris/canvas-lms-mcp/issues/436) and [#438](https://github.com/bruchris/canvas-lms-mcp/issues/438) in the Contributors list ([#479](https://github.com/bruchris/canvas-lms-mcp/issues/479)) ([773e0f6](https://github.com/bruchris/canvas-lms-mcp/commit/773e0f6ea9218c43820bfd8adfb94439ffd129be))
* **spec:** independent oracle for pseudonymizer coverage (BRU-3146) ([#483](https://github.com/bruchris/canvas-lms-mcp/issues/483)) ([31c7429](https://github.com/bruchris/canvas-lms-mcp/commit/31c74292ddeec95a78a847a0b85c98a76a94fb7d))

## [2.9.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.8.4...canvas-lms-mcp-v2.9.0) (2026-10-22)


### Features

* **canvas:** type module completion requirements and discussion requirement fields (BRU-3103) ([#457](https://github.com/bruchris/canvas-lms-mcp/issues/457)) ([ab7ded7](https://github.com/bruchris/canvas-lms-mcp/commit/ab7ded7c60cb0e1464b53c90a5715060dcd3fef8))
* **skills:** add canvas-course-requirements, the student planning workflow (BRU-3103) ([#465](https://github.com/bruchris/canvas-lms-mcp/issues/465)) ([3b24c4b](https://github.com/bruchris/canvas-lms-mcp/commit/3b24c4b2647f83e929b0783f481bda95d8a692c1))
* **student:** add get_my_course_requirements, the student requirement graph (BRU-3103) ([#463](https://github.com/bruchris/canvas-lms-mcp/issues/463)) ([522f949](https://github.com/bruchris/canvas-lms-mcp/commit/522f9493e4a6a7696c54df3a84c4529e7f40ef45))
* **tools:** add Canvas-grounded disambiguation params to dashboard, peer reviews, and accounts (BRU-3127) ([#474](https://github.com/bruchris/canvas-lms-mcp/issues/474)) ([ce6cfd6](https://github.com/bruchris/canvas-lms-mcp/commit/ce6cfd6717c4af998b9350e5837dd5d6b79bfc3a))
* **tools:** add opt-in Canvas toolsets and read-only startup controls (BRU-3128) ([#475](https://github.com/bruchris/canvas-lms-mcp/issues/475)) ([c346180](https://github.com/bruchris/canvas-lms-mcp/commit/c346180048d994582a305ee32609acd2d1eb1d8e))
* **tools:** add sections and assignment-group completeness tools (BRU-3129) ([#476](https://github.com/bruchris/canvas-lms-mcp/issues/476)) ([f18b52a](https://github.com/bruchris/canvas-lms-mcp/commit/f18b52a908a9fce29d4ea374007a018358df4dd9))
* **tools:** add the pure requirement-state engine and its fixtures (BRU-3103) ([#459](https://github.com/bruchris/canvas-lms-mcp/issues/459)) ([fefcac9](https://github.com/bruchris/canvas-lms-mcp/commit/fefcac94b6337ce3fca10ee3bda7a3dbff3a84bc))
* **tools:** expose account notifications to shared audiences (BRU-3133) ([#478](https://github.com/bruchris/canvas-lms-mcp/issues/478)) ([22449b5](https://github.com/bruchris/canvas-lms-mcp/commit/22449b5e948751cdd0de2cf9b5a952f398944eaf))


### Bug Fixes

* **pseudonym:** pseudonymize send_conversation participants (BRU-3126) ([#473](https://github.com/bruchris/canvas-lms-mcp/issues/473)) ([9ab1fbb](https://github.com/bruchris/canvas-lms-mcp/commit/9ab1fbbf24de7c79ab91c48eaf031f32eaeb0a18))
* **pseudonym:** pseudonymize submit_rubric_assessment's assessor and group fan-out (BRU-3123) ([#471](https://github.com/bruchris/canvas-lms-mcp/issues/471)) ([159f758](https://github.com/bruchris/canvas-lms-mcp/commit/159f758bbb4949a423a87508f99e28eba38c070e))


### Documentation

* **tools:** rewrite Accounts TDQS descriptions and routing (BRU-3108) ([#461](https://github.com/bruchris/canvas-lms-mcp/issues/461)) ([155e06b](https://github.com/bruchris/canvas-lms-mcp/commit/155e06b4e4f24ddc52365939a077299168160613))
* **tools:** rewrite Appointment Groups and Conversations TDQS descriptions (BRU-3124) ([#472](https://github.com/bruchris/canvas-lms-mcp/issues/472)) ([a45d03e](https://github.com/bruchris/canvas-lms-mcp/commit/a45d03ed41fb209baac0c32b4f159c9ce90ae285))
* **tools:** rewrite Assignments and Files TDQS descriptions and routing (BRU-3113) ([#466](https://github.com/bruchris/canvas-lms-mcp/issues/466)) ([a97a621](https://github.com/bruchris/canvas-lms-mcp/commit/a97a6218168c6634712ecb31819611300ecea745))
* **tools:** rewrite Calendar and Enrollments TDQS descriptions and routing ([#462](https://github.com/bruchris/canvas-lms-mcp/issues/462)) ([f1f6e1a](https://github.com/bruchris/canvas-lms-mcp/commit/f1f6e1aff50f887f0cc1fe47c94c813217e0af1e))
* **tools:** rewrite Classic Quiz TDQS descriptions and routing (BRU-3107) ([#460](https://github.com/bruchris/canvas-lms-mcp/issues/460)) ([6fbf9b1](https://github.com/bruchris/canvas-lms-mcp/commit/6fbf9b141a0bcabe48c5764a11d82c3444d2e69d))
* **tools:** rewrite New Quizzes TDQS descriptions and routing (BRU-3117) ([#467](https://github.com/bruchris/canvas-lms-mcp/issues/467)) ([a35e319](https://github.com/bruchris/canvas-lms-mcp/commit/a35e31925cc63a7bf8c1d6f31620b557a170ffcb))
* **tools:** rewrite Pages TDQS descriptions and routing (BRU-3112) ([#464](https://github.com/bruchris/canvas-lms-mcp/issues/464)) ([e588330](https://github.com/bruchris/canvas-lms-mcp/commit/e5883303254efa2e22ee8332d63e73f11f543223))
* **tools:** rewrite Peer Reviews TDQS descriptions and routing (BRU-3119) ([#468](https://github.com/bruchris/canvas-lms-mcp/issues/468)) ([1d472e1](https://github.com/bruchris/canvas-lms-mcp/commit/1d472e1aa0f521e961b2879bc404e46b05aba4a0))
* **tools:** rewrite Rubrics and Courses TDQS descriptions and routing (BRU-3122) ([#470](https://github.com/bruchris/canvas-lms-mcp/issues/470)) ([6493e94](https://github.com/bruchris/canvas-lms-mcp/commit/6493e94bc3902eb4f3c54b34a9fde176f5c4a617))
* **tools:** rewrite Submissions and Users TDQS descriptions and routing (BRU-3120) ([#469](https://github.com/bruchris/canvas-lms-mcp/issues/469)) ([357113b](https://github.com/bruchris/canvas-lms-mcp/commit/357113b88cddf355974e7457b51ef852f00d608c))

## [2.8.4](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.8.3...canvas-lms-mcp-v2.8.4) (2026-10-22)


### Documentation

* **tools:** rewrite Modules TDQS descriptions and sibling routing ([#455](https://github.com/bruchris/canvas-lms-mcp/issues/455)) ([7637a2e](https://github.com/bruchris/canvas-lms-mcp/commit/7637a2e5155ba21d7ebef0fb84fcca9de2b86bdc))

## [2.8.3](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.8.2...canvas-lms-mcp-v2.8.3) (2026-10-21)


### Documentation

* **discovery:** rewrite Phase 1E discussion tool descriptions (BRU-3090) ([#453](https://github.com/bruchris/canvas-lms-mcp/issues/453)) ([b3c7cec](https://github.com/bruchris/canvas-lms-mcp/commit/b3c7cecb736ffaa8e33a4c67df6739c8afe6a84a))

## [2.8.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.8.1...canvas-lms-mcp-v2.8.2) (2026-10-21)


### Bug Fixes

* **quizzes:** surface real answer values for completed Classic Quiz attempts (BRU-3085) ([#450](https://github.com/bruchris/canvas-lms-mcp/issues/450)) ([77ded9f](https://github.com/bruchris/canvas-lms-mcp/commit/77ded9f676d7e5debe5e3bab7713996e15b33aa9))


### Documentation

* **outcomes:** rewrite TDQS descriptions and routing guidance (BRU-3073) ([#452](https://github.com/bruchris/canvas-lms-mcp/issues/452)) ([57f861d](https://github.com/bruchris/canvas-lms-mcp/commit/57f861da525f1f9b3f1f1838118fcfae73c3c2ed))

## [2.8.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.8.0...canvas-lms-mcp-v2.8.1) (2026-10-21)


### Bug Fixes

* **groups:** pseudonymize group leaders on both group-listing tools ([#441](https://github.com/bruchris/canvas-lms-mcp/issues/441)) ([#449](https://github.com/bruchris/canvas-lms-mcp/issues/449)) ([91e57e1](https://github.com/bruchris/canvas-lms-mcp/commit/91e57e1017e327699025349cfd6c0a2359ffdd76))


### Documentation

* **tools:** rewrite TDQS descriptions for create_assignment, create_peer_review, update_discussion (BRU-3057) ([#447](https://github.com/bruchris/canvas-lms-mcp/issues/447)) ([2176bf4](https://github.com/bruchris/canvas-lms-mcp/commit/2176bf47d7841ad063c904d2843d5e4802b59966))

## [2.8.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.7.0...canvas-lms-mcp-v2.8.0) (2026-10-20)


### Features

* **stdio:** start without Canvas credentials and gate every tool call (BRU-3043) ([#445](https://github.com/bruchris/canvas-lms-mcp/issues/445)) ([1913be7](https://github.com/bruchris/canvas-lms-mcp/commit/1913be76eeecc5717e5c35bd9ceb764af8bfd6b1))

## [2.7.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.6.0...canvas-lms-mcp-v2.7.0) (2026-10-20)


### Features

* **groups:** add group category, group and membership write tools ([#438](https://github.com/bruchris/canvas-lms-mcp/issues/438)) ([bc9f2ca](https://github.com/bruchris/canvas-lms-mcp/commit/bc9f2ca20f1ec797cc6c365c224258c16788dcb1)), closes [#431](https://github.com/bruchris/canvas-lms-mcp/issues/431)


### Miscellaneous

* **deps-dev:** bump the dev-dependencies group with 5 updates ([#439](https://github.com/bruchris/canvas-lms-mcp/issues/439)) ([1584ce1](https://github.com/bruchris/canvas-lms-mcp/commit/1584ce1f6a725a37ae1bd5f47dd9b45be84e8c91))


### Documentation

* **discovery:** add tool-description standard, CI ratchet, and glama.json (BRU-3041) ([#444](https://github.com/bruchris/canvas-lms-mcp/issues/444)) ([e80a28f](https://github.com/bruchris/canvas-lms-mcp/commit/e80a28f7d8c5e52c6f79861f864e435cf7c4d286))


### CI/CD

* **maintainers:** add an SLA alarm for unattended outside PRs and issues ([#443](https://github.com/bruchris/canvas-lms-mcp/issues/443)) ([9bc2d76](https://github.com/bruchris/canvas-lms-mcp/commit/9bc2d7614b37a81231ec0df465edbea7500ef44e))

## [2.6.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.5.2...canvas-lms-mcp-v2.6.0) (2026-10-19)


### Features

* **modules:** add delete_module ([#436](https://github.com/bruchris/canvas-lms-mcp/issues/436)) ([7c717d7](https://github.com/bruchris/canvas-lms-mcp/commit/7c717d7592ded1dd3484b70ecfeae54659f285c4)), closes [#430](https://github.com/bruchris/canvas-lms-mcp/issues/430)

## [2.5.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.5.1...canvas-lms-mcp-v2.5.2) (2026-10-16)


### Documentation

* **canvas:** add unsafe-ID output fixtures and CANVAS_STRING_IDS docs (BRU-2853 Phase 2c) ([#432](https://github.com/bruchris/canvas-lms-mcp/issues/432)) ([78d98fc](https://github.com/bruchris/canvas-lms-mcp/commit/78d98fc37dd7e032b368f1fee8528d3fb9e90d85))

## [2.5.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.5.0...canvas-lms-mcp-v2.5.1) (2026-10-15)


### Documentation

* **readme:** credit [#424](https://github.com/bruchris/canvas-lms-mcp/issues/424) and [#425](https://github.com/bruchris/canvas-lms-mcp/issues/425) in the Contributors list ([#428](https://github.com/bruchris/canvas-lms-mcp/issues/428)) ([926e37a](https://github.com/bruchris/canvas-lms-mcp/commit/926e37a1f6a498bf27efc74932ec0c338303c5f9))
* **spec:** design the student course requirement graph (BRU-2952) ([#427](https://github.com/bruchris/canvas-lms-mcp/issues/427)) ([82c1fa6](https://github.com/bruchris/canvas-lms-mcp/commit/82c1fa6f417711330f28c162cfe76867c68e65b9))

## [2.5.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.4.2...canvas-lms-mcp-v2.5.0) (2026-10-15)


### Features

* **assignments:** expose lock_at and unlock_at on create and update ([#424](https://github.com/bruchris/canvas-lms-mcp/issues/424)) ([989911c](https://github.com/bruchris/canvas-lms-mcp/commit/989911c99f6f08cf11aae57870cd1f6795275789))
* **courses:** expose apply_assignment_group_weights and hide_final_grades on update_course ([#425](https://github.com/bruchris/canvas-lms-mcp/issues/425)) ([3443fa5](https://github.com/bruchris/canvas-lms-mcp/commit/3443fa5e2a92beb69eb6b77d13abb1e391a1a544))


### Miscellaneous

* **deps:** bump actions/setup-node from 7.0.0 to 7.1.0 ([#416](https://github.com/bruchris/canvas-lms-mcp/issues/416)) ([4911cb8](https://github.com/bruchris/canvas-lms-mcp/commit/4911cb84c1ac99f059993480c85729a7f50716cb))

## [2.4.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.4.1...canvas-lms-mcp-v2.4.2) (2026-10-14)


### Bug Fixes

* **deps:** raise SDK floor to 1.32.1, consolidate Dependabot patches (BRU-2938) ([#422](https://github.com/bruchris/canvas-lms-mcp/issues/422)) ([afc6720](https://github.com/bruchris/canvas-lms-mcp/commit/afc6720f0942ef1191c88b9d373c900d9f5defae))

## [2.4.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.4.0...canvas-lms-mcp-v2.4.1) (2026-10-14)


### Bug Fixes

* **rubrics:** return create_rubric's { rubric, rubric_association } envelope ([#419](https://github.com/bruchris/canvas-lms-mcp/issues/419)) ([c5e1e63](https://github.com/bruchris/canvas-lms-mcp/commit/c5e1e633533f6c9e3da29f276206ef375acefed2))


### CI/CD

* **release:** credit outside contributors in release notes ([#420](https://github.com/bruchris/canvas-lms-mcp/issues/420)) ([5421716](https://github.com/bruchris/canvas-lms-mcp/commit/5421716fcdbc9a6e2eff9e3fe3712f3d7fff65f3))

## [2.4.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.3.1...canvas-lms-mcp-v2.4.0) (2026-10-13)


### Features

* **rubrics:** add attach_rubric and delete_rubric ([#370](https://github.com/bruchris/canvas-lms-mcp/issues/370)) ([1624ffa](https://github.com/bruchris/canvas-lms-mcp/commit/1624ffa733e158aebc53ab38368f2c465d47e36e))


### Bug Fixes

* **rubrics:** expose rubric assignment associations on get_rubric ([#327](https://github.com/bruchris/canvas-lms-mcp/issues/327)) ([81b7da8](https://github.com/bruchris/canvas-lms-mcp/commit/81b7da869bddea3354376ba9a76790f387dc68b3))

## [2.3.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.3.0...canvas-lms-mcp-v2.3.1) (2026-10-13)


### Documentation

* fix stale tool-count heading in README ([#410](https://github.com/bruchris/canvas-lms-mcp/issues/410)) ([57b9af9](https://github.com/bruchris/canvas-lms-mcp/commit/57b9af94d70fcc400e7d9845b105627256f9fd77))
* October outreach draft (student tools, OAuth profile, destructive-tools gate) ([#411](https://github.com/bruchris/canvas-lms-mcp/issues/411)) ([c3783b1](https://github.com/bruchris/canvas-lms-mcp/commit/c3783b17c46b513ca0cf3054ec64a5c449d15659))

## [2.3.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.2.0...canvas-lms-mcp-v2.3.0) (2026-10-12)


### Features

* **discussions:** add read-only group discussion tools (BRU-2897) ([#412](https://github.com/bruchris/canvas-lms-mcp/issues/412)) ([deab955](https://github.com/bruchris/canvas-lms-mcp/commit/deab955180704d83a491566fc3185838029a7ec1))

## [2.2.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.1.0...canvas-lms-mcp-v2.2.0) (2026-10-10)


### Features

* **student:** add get_my_activity_stream with bounded pagination and PII handling (BRU-2802) ([#406](https://github.com/bruchris/canvas-lms-mcp/issues/406)) ([9234c9c](https://github.com/bruchris/canvas-lms-mcp/commit/9234c9c5b809f460ac335fd24ed2fcf794cb9486))
* **student:** add list_my_planner_items cross-course tool (BRU-2803) ([#409](https://github.com/bruchris/canvas-lms-mcp/issues/409)) ([c579311](https://github.com/bruchris/canvas-lms-mcp/commit/c5793118d72dc3ea55a0d93d9ec95712ec73bb48))


### Bug Fixes

* **pseudonym:** skip the pseudonym warm for comment authors Canvas anonymized (BRU-2865) ([#408](https://github.com/bruchris/canvas-lms-mcp/issues/408)) ([14cc6ff](https://github.com/bruchris/canvas-lms-mcp/commit/14cc6ff166013e25a9ff21c97fe96aa80946cc23))

## [2.1.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v2.0.0...canvas-lms-mcp-v2.1.0) (2026-10-09)


### Features

* **canvas:** add bounded maxItems support to client.paginate() (BRU-2801) ([#404](https://github.com/bruchris/canvas-lms-mcp/issues/404)) ([81c7702](https://github.com/bruchris/canvas-lms-mcp/commit/81c77024f389b5ab48fc1470c320a1dc588bd56d))
* **student:** add get_my_activity_stream_summary tool (BRU-2800) ([#405](https://github.com/bruchris/canvas-lms-mcp/issues/405)) ([30ba58f](https://github.com/bruchris/canvas-lms-mcp/commit/30ba58fd3531143e5f30ac6b5dd6ec3904363735))


### Documentation

* **spec:** cross-course student activity and planner tools design (BRU-2797) ([#401](https://github.com/bruchris/canvas-lms-mcp/issues/401)) ([790350a](https://github.com/bruchris/canvas-lms-mcp/commit/790350a3930d4d1bb594c94b56ac80a34e88fffb))

## [2.0.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.33.0...canvas-lms-mcp-v2.0.0) (2026-10-09)


### ⚠ BREAKING CHANGES

* **canvas:** the 122 identifier fields Canvas's key regexes convert and 11 of the 12 fields they miss change from number to CanvasId (string) in src/canvas/types.ts, so consumers of the independently importable CanvasClient see a type change on every response identifier, and tool text payloads carry "id": "123" rather than "id": 123. The transitional helper canvasIdFromResponse, added by PR 1b and documented there as PR 2a's to delete, is removed from the canvas-lms-mcp/canvas export.
* **canvas:** adopt canonical Canvas IDs across inputs, signatures and handlers (BRU-2827) ([#396](https://github.com/bruchris/canvas-lms-mcp/issues/396))

### Features

* **canvas:** adopt canonical Canvas IDs across inputs, signatures and handlers (BRU-2827) ([#396](https://github.com/bruchris/canvas-lms-mcp/issues/396)) ([8effa9d](https://github.com/bruchris/canvas-lms-mcp/commit/8effa9dc9ea073cb02f77aac7ca126b6ffd00458))
* **canvas:** normalize response identifiers to canonical Canvas IDs (BRU-2828) ([#399](https://github.com/bruchris/canvas-lms-mcp/issues/399)) ([7dc3a3f](https://github.com/bruchris/canvas-lms-mcp/commit/7dc3a3f3e787dba55308e5f287036d277eefc857))
* **canvas:** opt-in Canvas string-ID Accept header on all client paths (BRU-2828) ([#402](https://github.com/bruchris/canvas-lms-mcp/issues/402)) ([1760407](https://github.com/bruchris/canvas-lms-mcp/commit/176040766301ef5d72584ea01080c8031b91cb45))
* **quizzes:** add delete_quiz and delete_quiz_question for Classic Quizzes ([#369](https://github.com/bruchris/canvas-lms-mcp/issues/369)) ([cdfe6e2](https://github.com/bruchris/canvas-lms-mcp/commit/cdfe6e233f32cf4630e5100b467f4c01fed0b774))


### Documentation

* **canvas:** correct PR [#396](https://github.com/bruchris/canvas-lms-mcp/issues/396) review documentation findings (BRU-2838) ([#398](https://github.com/bruchris/canvas-lms-mcp/issues/398)) ([83dc8ca](https://github.com/bruchris/canvas-lms-mcp/commit/83dc8ca27a569724fce57238cfd472f682bf851d))

## [1.33.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.32.1...canvas-lms-mcp-v1.33.0) (2026-10-09)


### Features

* **canvas:** add the canonical Canvas identifier input type (BRU-2816) ([#395](https://github.com/bruchris/canvas-lms-mcp/issues/395)) ([7be1eb4](https://github.com/bruchris/canvas-lms-mcp/commit/7be1eb4318d0ab7a4ffab7fcb2fdca2e64dacf6c))


### Documentation

* **spec:** close the layout-block drift gate in both directions (BRU-2818) ([#392](https://github.com/bruchris/canvas-lms-mcp/issues/392)) ([cbc1c49](https://github.com/bruchris/canvas-lms-mcp/commit/cbc1c4922a8523dbb51037e291c8c530468e4228))
* **spec:** make depth-2 layout rows representative, not exhaustive (BRU-2822) ([#394](https://github.com/bruchris/canvas-lms-mcp/issues/394)) ([6e8d8ef](https://github.com/bruchris/canvas-lms-mcp/commit/6e8d8ef53a4549c910ebd7722c5b13067c9ee7ba))

## [1.32.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.32.0...canvas-lms-mcp-v1.32.1) (2026-10-06)


### Bug Fixes

* **cli:** print usage for top-level --help and -h ([#389](https://github.com/bruchris/canvas-lms-mcp/issues/389)) ([3b3aa32](https://github.com/bruchris/canvas-lms-mcp/commit/3b3aa32b68f0bcd4b8db23c22e25a24bd57cf3a8))

## [1.32.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.31.2...canvas-lms-mcp-v1.32.0) (2026-10-05)


### Features

* **prompts:** advertise the 16 Agent Skills as MCP prompts ([#358](https://github.com/bruchris/canvas-lms-mcp/issues/358)) ([1a2c000](https://github.com/bruchris/canvas-lms-mcp/commit/1a2c000cb99e6af43e6af586db4329533c72c3e3))

## [1.31.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.31.1...canvas-lms-mcp-v1.31.2) (2026-10-05)


### Documentation

* **spec:** correct PR 1b/1c split and inline count (BRU-2741) ([#385](https://github.com/bruchris/canvas-lms-mcp/issues/385)) ([298899e](https://github.com/bruchris/canvas-lms-mcp/commit/298899ecf0e67ba4d8764df31674b78eddd0fdb6))
* **spec:** fix PR 1b cast rationale and PR 1c dependency (BRU-2740, BRU-2741) ([#384](https://github.com/bruchris/canvas-lms-mcp/issues/384)) ([7ad650c](https://github.com/bruchris/canvas-lms-mcp/commit/7ad650c48f4741aa7b7d73965365db6e8fcc8402))
* **spec:** merge PR 1b and PR 1c; re-measure Phase 1 compile counts (BRU-2743) ([#386](https://github.com/bruchris/canvas-lms-mcp/issues/386)) ([ff88077](https://github.com/bruchris/canvas-lms-mcp/commit/ff880779fb0f61d64fe7bd716c64c1f5891979fe))
* **spec:** preserve 64-bit Canvas identifiers without precision loss (BRU-2730) ([#382](https://github.com/bruchris/canvas-lms-mcp/issues/382)) ([d3d3705](https://github.com/bruchris/canvas-lms-mcp/commit/d3d3705c616357fb41b30de68391d3a302971b9d))
* **spec:** resolve PR 1b/1c order with transitional union (BRU-2741) ([#387](https://github.com/bruchris/canvas-lms-mcp/issues/387)) ([dddf625](https://github.com/bruchris/canvas-lms-mcp/commit/dddf625a45818a3d8f965f7e1d3e50d68cdfd83b))

## [1.31.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.31.0...canvas-lms-mcp-v1.31.1) (2026-10-04)


### Bug Fixes

* **new-quizzes:** nest item create/update body under `item` ([#377](https://github.com/bruchris/canvas-lms-mcp/issues/377)) ([acd68be](https://github.com/bruchris/canvas-lms-mcp/commit/acd68be4993b667baa663895216fb69ebbd685ae))

## [1.31.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.30.0...canvas-lms-mcp-v1.31.0) (2026-10-03)


### Features

* **assignments:** expose published, omit_from_final_grade and grade_group_students_individually ([#371](https://github.com/bruchris/canvas-lms-mcp/issues/371)) ([3e004c3](https://github.com/bruchris/canvas-lms-mcp/commit/3e004c3a74b9a101f2fe352e64f06a79c8ed6cc8))
* **modules:** add update_module_item and delete_module_item; accept page_url on create_module_item ([#368](https://github.com/bruchris/canvas-lms-mcp/issues/368)) ([1427411](https://github.com/bruchris/canvas-lms-mcp/commit/14274110d5f6e8c95e404fc53c91145a200441e1))


### Bug Fixes

* **canvas:** fail closed when pagination cap truncates results (BRU-2669) ([#373](https://github.com/bruchris/canvas-lms-mcp/issues/373)) ([10914f5](https://github.com/bruchris/canvas-lms-mcp/commit/10914f50d01ef5180a1cf236cf67b173033ea849))
* **deps:** refresh lockfile to clear residual dependency advisories ([#375](https://github.com/bruchris/canvas-lms-mcp/issues/375)) ([3d05972](https://github.com/bruchris/canvas-lms-mcp/commit/3d05972d3f4bc0f1767fa2d7b050106ee6108557))
* **discussions:** classify anonymous-topic 404s instead of "check the ID" ([#378](https://github.com/bruchris/canvas-lms-mcp/issues/378)) ([86e42cd](https://github.com/bruchris/canvas-lms-mcp/commit/86e42cdc7e253e6d6ed6e36d2ae2a6d20c3b7bc3))
* **new-quizzes:** nest create/update payload under `quiz` as the New Quizzes API requires ([#367](https://github.com/bruchris/canvas-lms-mcp/issues/367)) ([0a43dfb](https://github.com/bruchris/canvas-lms-mcp/commit/0a43dfbea1d7a515156b3e17322b814bc30ec183))


### Miscellaneous

* **deps:** bump @modelcontextprotocol/sdk from 1.30.0 to 1.30.1 ([#372](https://github.com/bruchris/canvas-lms-mcp/issues/372)) ([40f1947](https://github.com/bruchris/canvas-lms-mcp/commit/40f1947784fcedb04e94aaf852577fe4ed71abf8))


### Documentation

* **spec:** annotate the 9 shipped "v1.0 exclusions"; fix the present-tense constraints (BRU-2695) ([#380](https://github.com/bruchris/canvas-lms-mcp/issues/380)) ([5926d55](https://github.com/bruchris/canvas-lms-mcp/commit/5926d55f41fd14f5728eadacfcc0e636b1787eee))
* **spec:** replace design spec's pre-OAuth auth section with the shipped profile model (BRU-2673) ([#376](https://github.com/bruchris/canvas-lms-mcp/issues/376)) ([fb01ed1](https://github.com/bruchris/canvas-lms-mcp/commit/fb01ed1a3b755a5dfddacadc95384699574519e4))
* **spec:** replace the never-built dev-team skills section; gate the whole layout block (BRU-2681) ([#379](https://github.com/bruchris/canvas-lms-mcp/issues/379)) ([7327d94](https://github.com/bruchris/canvas-lms-mcp/commit/7327d94aebb8464daf8752f9df2ca89a18626144))

## [1.30.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.29.5...canvas-lms-mcp-v1.30.0) (2026-09-20)


### Features

* **auth:** add oauth_brokered MCP OAuth profile with host-visible login ([#302](https://github.com/bruchris/canvas-lms-mcp/issues/302)) ([#356](https://github.com/bruchris/canvas-lms-mcp/issues/356)) ([ad1bec7](https://github.com/bruchris/canvas-lms-mcp/commit/ad1bec7de87160e9fee12a2b5cefb5c42f6d78a6))


### Bug Fixes

* **auth:** sanitize Canvas OAuth error code before logging (PR [#356](https://github.com/bruchris/canvas-lms-mcp/issues/356) follow-ups N3-N5) ([#365](https://github.com/bruchris/canvas-lms-mcp/issues/365)) ([edcf50e](https://github.com/bruchris/canvas-lms-mcp/commit/edcf50eab83d205a04c0e6ce716a8041ca44f834))

## [1.29.5](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.29.4...canvas-lms-mcp-v1.29.5) (2026-09-19)


### Bug Fixes

* **quizzes:** keep question-bank responses in get_quiz_question_responses ([#360](https://github.com/bruchris/canvas-lms-mcp/issues/360)) ([0e3739a](https://github.com/bruchris/canvas-lms-mcp/commit/0e3739aa29f20d8c84f86655e12fa69eb8713133))


### Documentation

* **spec:** MCP Skills Extension (SEP-2640) design (BRU-2549) ([#353](https://github.com/bruchris/canvas-lms-mcp/issues/353)) ([6b2e0c0](https://github.com/bruchris/canvas-lms-mcp/commit/6b2e0c0d33741121cd9737c81924134ebb391c40))
* **spec:** rubric assessment gradebook effects — explicit intent, preflight, verified postconditions (BRU-2550) ([#354](https://github.com/bruchris/canvas-lms-mcp/issues/354)) ([1f6dca3](https://github.com/bruchris/canvas-lms-mcp/commit/1f6dca39e2bcc0be040e30d849a6b322d1fde914))

## [1.29.4](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.29.3...canvas-lms-mcp-v1.29.4) (2026-09-19)


### Bug Fixes

* **skills:** quote canvas-admin-roster description, add YAML frontmatter guard ([#357](https://github.com/bruchris/canvas-lms-mcp/issues/357)) ([5aee006](https://github.com/bruchris/canvas-lms-mcp/commit/5aee0061b7b1c4ad9b4baf5c6c99eb48c16d3622))

## [1.29.3](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.29.2...canvas-lms-mcp-v1.29.3) (2026-09-11)


### Bug Fixes

* **deps:** clear 3 moderate hono advisories ([#347](https://github.com/bruchris/canvas-lms-mcp/issues/347)) ([853164c](https://github.com/bruchris/canvas-lms-mcp/commit/853164c2bf64f1b995292a9840c3a6b1bc95f3e4))


### Documentation

* **spec:** fix five drifted claims in design spec, gate two mechanically ([#349](https://github.com/bruchris/canvas-lms-mcp/issues/349)) ([d4f574b](https://github.com/bruchris/canvas-lms-mcp/commit/d4f574b6c8cd04e87f71aa0cbfa6712e2fe73189))

## [1.29.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.29.1...canvas-lms-mcp-v1.29.2) (2026-09-10)


### Bug Fixes

* **http:** deny pseudonym reverse lookup on the shared HTTP transport ([#344](https://github.com/bruchris/canvas-lms-mcp/issues/344)) ([9de298d](https://github.com/bruchris/canvas-lms-mcp/commit/9de298d738ed4517cbcfe8d2ff92f27ba3866ad0))
* **tools:** advertise JSON Schema 2020-12 on every tool schema ([#345](https://github.com/bruchris/canvas-lms-mcp/issues/345)) ([5b6fc4d](https://github.com/bruchris/canvas-lms-mcp/commit/5b6fc4df5da10d6b8ebd0c6f8ba4d21457aa429e)), closes [#341](https://github.com/bruchris/canvas-lms-mcp/issues/341)

## [1.29.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.29.0...canvas-lms-mcp-v1.29.1) (2026-09-08)


### Miscellaneous

* **deps-dev:** bump the dev-dependencies group with 5 updates ([#342](https://github.com/bruchris/canvas-lms-mcp/issues/342)) ([a9b1a38](https://github.com/bruchris/canvas-lms-mcp/commit/a9b1a38c65b8a30c4f8b321d440eb59cfcaab456))

## [1.29.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.28.0...canvas-lms-mcp-v1.29.0) (2026-09-05)


### Features

* **tools:** add CANVAS_DESTRUCTIVE_TOOLS policy gate ([#337](https://github.com/bruchris/canvas-lms-mcp/issues/337)) ([1536eee](https://github.com/bruchris/canvas-lms-mcp/commit/1536eee04f2e43ed1850cddd9bf3fdd6716989d5))


### Bug Fixes

* **deps:** update fast-uri and qs to clear 6 audit advisories ([#336](https://github.com/bruchris/canvas-lms-mcp/issues/336)) ([22fd183](https://github.com/bruchris/canvas-lms-mcp/commit/22fd183fc9c9dd54454d6d544ce37187e01e3556))
* **discovery:** derive manifest audience from runtime ToolDefinition, not a parallel table ([#340](https://github.com/bruchris/canvas-lms-mcp/issues/340)) ([9c1e8c0](https://github.com/bruchris/canvas-lms-mcp/commit/9c1e8c08cbb0f2a49a33647ddd3d9390622db7d8))


### Documentation

* **educator-guide:** document all 48 write tools, fix tool count drift ([#339](https://github.com/bruchris/canvas-lms-mcp/issues/339)) ([ce54e78](https://github.com/bruchris/canvas-lms-mcp/commit/ce54e781ba31cf5b38cedf8590634ab36d8f603a))

## [1.28.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.8...canvas-lms-mcp-v1.28.0) (2026-09-03)


### Features

* **tools:** add strict structured output contract and migrate pages ([#333](https://github.com/bruchris/canvas-lms-mcp/issues/333)) ([20540d9](https://github.com/bruchris/canvas-lms-mcp/commit/20540d9a56b213fabc193c7d0d01e968b6bebfa6))


### Bug Fixes

* **release:** sync server.json version with published release ([#335](https://github.com/bruchris/canvas-lms-mcp/issues/335)) ([d37aaef](https://github.com/bruchris/canvas-lms-mcp/commit/d37aaefbe44a77f6b9ba6cf70ea6ec85799530d1))

## [1.27.8](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.7...canvas-lms-mcp-v1.27.8) (2026-09-01)


### Miscellaneous

* **deps-dev:** bump the dev-dependencies group with 5 updates ([#330](https://github.com/bruchris/canvas-lms-mcp/issues/330)) ([3b4f307](https://github.com/bruchris/canvas-lms-mcp/commit/3b4f30741540e8cdcd21bd462a1c97288904161f))

## [1.27.7](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.6...canvas-lms-mcp-v1.27.7) (2026-08-31)


### Documentation

* **spec:** server-enforced confirmation for destructive Canvas tools (BRU-2390) ([#328](https://github.com/bruchris/canvas-lms-mcp/issues/328)) ([0fc2e6b](https://github.com/bruchris/canvas-lms-mcp/commit/0fc2e6b4d1d96729077eda45cf20a920220215de))

## [1.27.6](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.5...canvas-lms-mcp-v1.27.6) (2026-08-28)


### Bug Fixes

* **tools:** bound quadratic-backtracking regexes in HTML audit tools ([#324](https://github.com/bruchris/canvas-lms-mcp/issues/324)) ([0fcada5](https://github.com/bruchris/canvas-lms-mcp/commit/0fcada5805df130bad13d51ec43ea78f34a539f3))


### Miscellaneous

* **deps:** bump @types/node to ^26.4.0 ([#325](https://github.com/bruchris/canvas-lms-mcp/issues/325)) ([2151237](https://github.com/bruchris/canvas-lms-mcp/commit/21512374fcf92c928ba0476698aa7e89b47ff7bf))

## [1.27.5](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.4...canvas-lms-mcp-v1.27.5) (2026-08-27)


### Documentation

* **spec:** grading-ready submission content extraction design (BRU-2344) ([#321](https://github.com/bruchris/canvas-lms-mcp/issues/321)) ([f1a3444](https://github.com/bruchris/canvas-lms-mcp/commit/f1a3444b72d160f5165bafc196f85b9a8ec98b1a))

## [1.27.4](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.3...canvas-lms-mcp-v1.27.4) (2026-08-21)


### Miscellaneous

* **deps-dev:** bump the dev-dependencies group across 1 directory with 8 updates ([#319](https://github.com/bruchris/canvas-lms-mcp/issues/319)) ([af16293](https://github.com/bruchris/canvas-lms-mcp/commit/af1629399a95c809e34d5494edd4baa8438178bb))

## [1.27.3](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.2...canvas-lms-mcp-v1.27.3) (2026-08-21)


### Bug Fixes

* **deps:** add nanoid override to clear one high advisory (dev-only) ([#312](https://github.com/bruchris/canvas-lms-mcp/issues/312)) ([36b78d9](https://github.com/bruchris/canvas-lms-mcp/commit/36b78d9adab2ed04bdc33858e0be3f9554a60b9f))
* **tools:** decode HTML entities before javascript: scheme check in audit_course_links ([#316](https://github.com/bruchris/canvas-lms-mcp/issues/316)) ([969e3b9](https://github.com/bruchris/canvas-lms-mcp/commit/969e3b92807ca5973df7f08ea4197e78a545e0bc))


### Miscellaneous

* **ci:** add npm ecosystem to dependabot ([#317](https://github.com/bruchris/canvas-lms-mcp/issues/317)) ([919e6ca](https://github.com/bruchris/canvas-lms-mcp/commit/919e6ca4aa8762f29e8989cf6684867ed8a44635))

## [1.27.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.1...canvas-lms-mcp-v1.27.2) (2026-08-21)


### Bug Fixes

* avoid tuple-style JSON Schema in new_appointments for OpenAI-compatible clients ([#308](https://github.com/bruchris/canvas-lms-mcp/issues/308)) ([8a1ed50](https://github.com/bruchris/canvas-lms-mcp/commit/8a1ed50990ee9f551869b09494e30b0ad4c76961))


### Performance Improvements

* **tools:** bound quiz fan-out in course audit tools ([#297](https://github.com/bruchris/canvas-lms-mcp/issues/297)) ([eb209c1](https://github.com/bruchris/canvas-lms-mcp/commit/eb209c1b00e6a8136bbc41a51542bd08ddbe6ae0))


### CI/CD

* add scheduled dependency audit workflow ([#296](https://github.com/bruchris/canvas-lms-mcp/issues/296)) ([7a20250](https://github.com/bruchris/canvas-lms-mcp/commit/7a202508e446c8d8fc2a21aa207689cbdb3a08e0))

## [1.27.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.27.0...canvas-lms-mcp-v1.27.1) (2026-08-15)


### Miscellaneous

* add perf section to release-please changelog-sections ([#309](https://github.com/bruchris/canvas-lms-mcp/issues/309)) ([adac93c](https://github.com/bruchris/canvas-lms-mcp/commit/adac93c65c36d83ca8023411a280a20bc46467b8))

## [1.27.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.26.0...canvas-lms-mcp-v1.27.0) (2026-08-14)


### Features

* **security:** fence Canvas-authored content as untrusted in model context ([#305](https://github.com/bruchris/canvas-lms-mcp/issues/305)) ([240c027](https://github.com/bruchris/canvas-lms-mcp/commit/240c02729000bf699f67570224dc8bd409e7d069))
* **tools:** add opt-in assignment_submission domain (submit_assignment, upload_submission_file) ([#274](https://github.com/bruchris/canvas-lms-mcp/issues/274)) ([faa8344](https://github.com/bruchris/canvas-lms-mcp/commit/faa834487fb5758190750df0143ca6c214519c5c))
* **ui:** strip provenance fences in widgets and fence the 4 UI-bound tools ([#307](https://github.com/bruchris/canvas-lms-mcp/issues/307)) ([c5d5f1e](https://github.com/bruchris/canvas-lms-mcp/commit/c5d5f1e899cf5248d36d9f5700497133b1e32e34))


### Bug Fixes

* **deps:** raise stale security-pin floors to clear 7 advisories ([#295](https://github.com/bruchris/canvas-lms-mcp/issues/295)) ([3d8f959](https://github.com/bruchris/canvas-lms-mcp/commit/3d8f959d1c577ba58bfb3994ca258266892db9a8))
* **tools:** reject Canvas announcement permission downgrades ([#303](https://github.com/bruchris/canvas-lms-mcp/issues/303)) ([e2a2415](https://github.com/bruchris/canvas-lms-mcp/commit/e2a2415715f776724787e6fc444d3c812decab99))
* **tools:** upcoming_events tools no longer promise behavior Canvas does not deliver ([#293](https://github.com/bruchris/canvas-lms-mcp/issues/293)) ([86bfb48](https://github.com/bruchris/canvas-lms-mcp/commit/86bfb482a7ab46a4f616c0d9231159cea53cd26c))


### Miscellaneous

* **security:** ignore .tmp-* / *.tmp scratch files, add CI guard ([#298](https://github.com/bruchris/canvas-lms-mcp/issues/298)) ([a87d008](https://github.com/bruchris/canvas-lms-mcp/commit/a87d0086a16acb820831fac5726b71f408e7e50f))
* **security:** pin GitHub Actions to commit SHAs, add dependabot ([#299](https://github.com/bruchris/canvas-lms-mcp/issues/299)) ([69c3695](https://github.com/bruchris/canvas-lms-mcp/commit/69c3695884d7420541c280e4bdebcc1437af25c9))


### Documentation

* **marketing:** add August 2026 outreach draft for r/mcp, r/ClaudeAI, r/ClaudeCode, Show HN ([#301](https://github.com/bruchris/canvas-lms-mcp/issues/301)) ([c09ba84](https://github.com/bruchris/canvas-lms-mcp/commit/c09ba84e3fc2b4f1da9cffe1c4dddb2a3c3efb27))
* **spec:** provenance fencing design for Canvas-authored content (BRU-2104) ([#300](https://github.com/bruchris/canvas-lms-mcp/issues/300)) ([b894370](https://github.com/bruchris/canvas-lms-mcp/commit/b89437018f2e02ae24084b2a3959dd5b3d3cf098))

## [1.26.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.25.0...canvas-lms-mcp-v1.26.0) (2026-08-05)


### Features

* ship a Claude Code plugin bundling MCP config + 16 skills ([#291](https://github.com/bruchris/canvas-lms-mcp/issues/291)) ([76f9651](https://github.com/bruchris/canvas-lms-mcp/commit/76f96513101dd7d645aecdd1ee25781d9a96d71c))


### Documentation

* **research:** document GitHub MCP Server Registry submission (BRU-2035) ([#290](https://github.com/bruchris/canvas-lms-mcp/issues/290)) ([cde6ba9](https://github.com/bruchris/canvas-lms-mcp/commit/cde6ba91a708bb32d22d15a83969ea40085c2799))
* **research:** install-surfaces audit — one-click setup vs modern agent capability surfaces (BRU-2033) ([#289](https://github.com/bruchris/canvas-lms-mcp/issues/289)) ([d8b89fd](https://github.com/bruchris/canvas-lms-mcp/commit/d8b89fdb07a695ae5d0f7b9bdd1754d7016b6727))


### CI/CD

* bump GitHub Actions off Node 20 deprecation ([#287](https://github.com/bruchris/canvas-lms-mcp/issues/287)) ([5b157ef](https://github.com/bruchris/canvas-lms-mcp/commit/5b157efff38d15c7b7d9c73f18776b6ab0c947e0))

## [1.25.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.24.0...canvas-lms-mcp-v1.25.0) (2026-08-04)


### Features

* **tools:** tool titles + privacy policy for Connectors Directory readiness ([#280](https://github.com/bruchris/canvas-lms-mcp/issues/280)) ([e5ad732](https://github.com/bruchris/canvas-lms-mcp/commit/e5ad73270873aba243e1728abeedb51cf9a79d38))


### Bug Fixes

* **canvas:** bound HTTP fan-out in PagesModule.listWithBodies ([#284](https://github.com/bruchris/canvas-lms-mcp/issues/284)) ([5499bf9](https://github.com/bruchris/canvas-lms-mcp/commit/5499bf978b49c409aefec29ac812fe3eb34c797e))
* **deps:** move pnpm.overrides to pnpm-workspace.yaml (pnpm 11 drops the pnpm field) ([#282](https://github.com/bruchris/canvas-lms-mcp/issues/282)) ([c078937](https://github.com/bruchris/canvas-lms-mcp/commit/c078937db9355c86ce84146455b85f3e8cb9a66c))
* **deps:** pin body-parser &gt;=2.3.0 to clear GHSA-v422-hmwv-36x6 ([#285](https://github.com/bruchris/canvas-lms-mcp/issues/285)) ([172e2bd](https://github.com/bruchris/canvas-lms-mcp/commit/172e2bd3fc5517d12b400479eecfcf8f6441a742))
* **docs:** MCP Registry metadata drift, badge 404, Cursor/VS Code deep links ([#278](https://github.com/bruchris/canvas-lms-mcp/issues/278)) ([37d5a51](https://github.com/bruchris/canvas-lms-mcp/commit/37d5a51eccab5afd81e2c5ac87ac06f6f9101f25)), closes [#275](https://github.com/bruchris/canvas-lms-mcp/issues/275) [#276](https://github.com/bruchris/canvas-lms-mcp/issues/276)


### Documentation

* **skills:** refresh skills against 163-tool surface + add accessibility-sweep and office-hours (BRU-2018) ([#286](https://github.com/bruchris/canvas-lms-mcp/issues/286)) ([31de1e6](https://github.com/bruchris/canvas-lms-mcp/commit/31de1e69950927ac6845933771a3f18c59d3b343))
* **spec:** enumerate 17 missing tools + CI-gate spec inventory (BRU-1990) ([#283](https://github.com/bruchris/canvas-lms-mcp/issues/283)) ([07d2d2d](https://github.com/bruchris/canvas-lms-mcp/commit/07d2d2db144d27ff835ad0dafc8b53c912790e5d))

## [1.24.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.23.0...canvas-lms-mcp-v1.24.0) (2026-07-30)


### Features

* **tools:** add appointment_groups domain (Canvas Scheduler) ([#270](https://github.com/bruchris/canvas-lms-mcp/issues/270)) ([34294cc](https://github.com/bruchris/canvas-lms-mcp/commit/34294ccd7691e75297dafb41466ab1fdfee0d1ae))
* **tools:** add content_migrations domain (course copy / import) ([#262](https://github.com/bruchris/canvas-lms-mcp/issues/262)) ([0cb74c1](https://github.com/bruchris/canvas-lms-mcp/commit/0cb74c135bfef41188893829d5108dc9943a54ef))


### Bug Fixes

* **docs:** update security note for SDK 1.30.0 / hono ^4.12.27 ([#264](https://github.com/bruchris/canvas-lms-mcp/issues/264)) ([e2ef3b0](https://github.com/bruchris/canvas-lms-mcp/commit/e2ef3b0c4eb2e91b45abae0abe2eac339cec2b74))
* **docs:** update stale tool counts in package.json + manifest.json to 155/40 ([#269](https://github.com/bruchris/canvas-lms-mcp/issues/269)) ([b1b663f](https://github.com/bruchris/canvas-lms-mcp/commit/b1b663f60899d6055c449da735bfb48d11363339))
* **files:** resolve relative upload_url against Canvas baseUrl for self-hosted instances ([#259](https://github.com/bruchris/canvas-lms-mcp/issues/259)) ([65b59a6](https://github.com/bruchris/canvas-lms-mcp/commit/65b59a662984f321c3946b031fb046d99d78c03b)), closes [#258](https://github.com/bruchris/canvas-lms-mcp/issues/258)
* **pseudonym:** pseudonymize child_events user PII in appointment_groups responses ([#273](https://github.com/bruchris/canvas-lms-mcp/issues/273)) ([41bdf68](https://github.com/bruchris/canvas-lms-mcp/commit/41bdf68b8b7fd5b73b10c214a125b2416f9313ac))


### Miscellaneous

* **deps:** bump @modelcontextprotocol/sdk ^1.29.0 -&gt; ^1.30.0 ([#261](https://github.com/bruchris/canvas-lms-mcp/issues/261)) ([d4abe11](https://github.com/bruchris/canvas-lms-mcp/commit/d4abe1140612d428b8b50e0faf8051d88fcd70f4))
* **deps:** vendor ext-apps helpers, drop @modelcontextprotocol/ext-apps (BRU-1924) ([#266](https://github.com/bruchris/canvas-lms-mcp/issues/266)) ([1886b2a](https://github.com/bruchris/canvas-lms-mcp/commit/1886b2a35942bbcf1526d4ef032f860ddc519eda))


### Documentation

* fix stale read/write tool split (106/42 -&gt; 112/43) ([#267](https://github.com/bruchris/canvas-lms-mcp/issues/267)) ([de9a15c](https://github.com/bruchris/canvas-lms-mcp/commit/de9a15c860c7bc25d80ca2aebf855f8c72f9217d))
* **plans:** MCP SDK v2 + 2026-07-28 revision migration design ([#263](https://github.com/bruchris/canvas-lms-mcp/issues/263)) ([b103eaa](https://github.com/bruchris/canvas-lms-mcp/commit/b103eaac44bf48bd490a7c7548d104bfe123fbda))
* **spec:** fix off-by-one in resolve_pseudonym conditional-tool ordinal ([#265](https://github.com/bruchris/canvas-lms-mcp/issues/265)) ([ceebef7](https://github.com/bruchris/canvas-lms-mcp/commit/ceebef730d138ced98244c0bb9c65686e7de9a64))
* **spec:** student assignment submission with integrity gating (BRU-1966) ([#271](https://github.com/bruchris/canvas-lms-mcp/issues/271)) ([d448348](https://github.com/bruchris/canvas-lms-mcp/commit/d4483482800747a1123ed50a88ca595d6ce9a3eb))

## [1.23.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.22.0...canvas-lms-mcp-v1.23.0) (2026-07-24)


### Features

* **accessibility:** add audit_course_accessibility tool (issue [#245](https://github.com/bruchris/canvas-lms-mcp/issues/245)) ([#249](https://github.com/bruchris/canvas-lms-mcp/issues/249)) ([1d6b438](https://github.com/bruchris/canvas-lms-mcp/commit/1d6b438d7a2c13442c67c8ebbe86ec4e2e8e7368))
* **accounts:** add list_account_notifications tool ([#178](https://github.com/bruchris/canvas-lms-mcp/issues/178)) ([6b3097e](https://github.com/bruchris/canvas-lms-mcp/commit/6b3097e09033594247a1db4f4abe28383ad7fd03))
* **accounts:** add view_account_notifications interactive MCP Apps widget ([#179](https://github.com/bruchris/canvas-lms-mcp/issues/179)) ([c844933](https://github.com/bruchris/canvas-lms-mcp/commit/c844933990b6844527afacba57d797643aa83105))
* add list_students_needing_attention tool (Signal B) [BRU-1593] ([#176](https://github.com/bruchris/canvas-lms-mcp/issues/176)) ([76f790c](https://github.com/bruchris/canvas-lms-mcp/commit/76f790c8ba2e69b8741b4acb4ce5101cb74764bc))
* add list_submission_comments_needing_attention tool (Signal A) [BRU-1592] ([#174](https://github.com/bruchris/canvas-lms-mcp/issues/174)) ([3bd8afa](https://github.com/bruchris/canvas-lms-mcp/commit/3bd8afa06e4faf0346320099a35e421e277d7aac))
* **analytics:** add get_assignment_analytics tool (per-assignment score distribution) ([#244](https://github.com/bruchris/canvas-lms-mcp/issues/244)) ([30831f4](https://github.com/bruchris/canvas-lms-mcp/commit/30831f4a539f380e635bd474421409256856d4ba))
* **assignments:** create and audit assignment date/availability overrides ([3874dcc](https://github.com/bruchris/canvas-lms-mcp/commit/3874dcc868fbd2c1265d91d0a97a46a00961fbae))
* **content-exports:** add course content export tools (create, get, list) ([77bdead](https://github.com/bruchris/canvas-lms-mcp/commit/77bdead30f7e6c3f1b0e8b287d4300ab1da5b03e))
* **course-setup:** add check_course_setup course-readiness report ([31a0b4f](https://github.com/bruchris/canvas-lms-mcp/commit/31a0b4fa469d140b1dd8241a64ea7efe31d05341))
* **course-setup:** flag assignments still open past their due date ([26d071c](https://github.com/bruchris/canvas-lms-mcp/commit/26d071c80ac6c8e9a916ff498608cb88cfc08f9d))
* **discussions:** expose is_announcement and delayed_post_at params ([#195](https://github.com/bruchris/canvas-lms-mcp/issues/195)) ([8e23c1f](https://github.com/bruchris/canvas-lms-mcp/commit/8e23c1f2222a739b5855a291243ce9874117dc50))
* **files:** add find_duplicate_files tool for accessibility cleanup ([b28a2a7](https://github.com/bruchris/canvas-lms-mcp/commit/b28a2a79bda09392a3ea14276809f5c360eea84c))
* **grade-explanation:** add explain_grade weighted-grade reconciliation tool ([f7ef60a](https://github.com/bruchris/canvas-lms-mcp/commit/f7ef60aa13b03547317b944fbc43cb8f709801ca))
* **grade-projection:** add project_grade tool for grade projection ([#248](https://github.com/bruchris/canvas-lms-mcp/issues/248)) ([32e0fcc](https://github.com/bruchris/canvas-lms-mcp/commit/32e0fcc2f567a18a3019769b0c53f6abe7717aa7))
* **grading-policy:** explain a course's grading automation policy ([459bc16](https://github.com/bruchris/canvas-lms-mcp/commit/459bc16510001ec595f71ac56bd4c0a5cf6e4c74))
* **grading-standards:** list, create, and apply course grading standards ([09c49ca](https://github.com/bruchris/canvas-lms-mcp/commit/09c49cabfe74640b9e615234ebdb809033c43b43)), closes [#186](https://github.com/bruchris/canvas-lms-mcp/issues/186)
* **link-audit:** detect broken and cross-course links in course content ([614d063](https://github.com/bruchris/canvas-lms-mcp/commit/614d063a1ae58725e14c324265a78d36a9e9f4b8)), closes [#218](https://github.com/bruchris/canvas-lms-mcp/issues/218)
* **link-audit:** scan quizzes for broken and cross-course links ([f0add9e](https://github.com/bruchris/canvas-lms-mcp/commit/f0add9e0ac0931072cb5118a1c553d1f440ed00c)), closes [#227](https://github.com/bruchris/canvas-lms-mcp/issues/227)
* **quiz-accommodations:** add New Quizzes accommodation tools ([#226](https://github.com/bruchris/canvas-lms-mcp/issues/226)) ([d558989](https://github.com/bruchris/canvas-lms-mcp/commit/d5589899722644a5c67d731ad65db5236b1cd03e))
* **quizzes:** add get_quiz_question_responses grade-by-question tool ([08913f5](https://github.com/bruchris/canvas-lms-mcp/commit/08913f55e29431271477eda1b42ea3df46dfeab5))
* **quizzes:** add get_quiz_submission_events tool ([87a1639](https://github.com/bruchris/canvas-lms-mcp/commit/87a1639914dc6f4f0417f71ed1a71e58ecb83fc4))
* **quizzes:** apply per-student quiz accommodations across a course ([fb86f6b](https://github.com/bruchris/canvas-lms-mcp/commit/fb86f6bdbfdf73951366cd37edb333d5030ba6ae))
* **roles:** add role-based tool filtering (student/teacher/admin) [BRU-1637] ([#190](https://github.com/bruchris/canvas-lms-mcp/issues/190)) ([da82137](https://github.com/bruchris/canvas-lms-mcp/commit/da821379601094b748371bfef4c51624d5fb38de))
* **student-search:** add find_student_across_courses tool ([#246](https://github.com/bruchris/canvas-lms-mcp/issues/246)) ([a0fa063](https://github.com/bruchris/canvas-lms-mcp/commit/a0fa063cf38ad3ba2eb1b59728a33f54c8aad8eb))
* **student:** surface instructor and peer feedback comments on my submissions ([aeb87bc](https://github.com/bruchris/canvas-lms-mcp/commit/aeb87bc07ff2a4f3089e29f093ff5b52fa909a41))
* **submissions:** surface course submissions awaiting manual grading ([00a794f](https://github.com/bruchris/canvas-lms-mcp/commit/00a794f6717074d0788c7a1ff54587d599a918fe)), closes [#221](https://github.com/bruchris/canvas-lms-mcp/issues/221)
* **tools:** add list_course_submission_files for bulk student-work archiving ([025746b](https://github.com/bruchris/canvas-lms-mcp/commit/025746b7b6e4e961cd8a5f7098f9f520734e4689))


### Bug Fixes

* **docs:** update tool count 147→148 in README, landing page, spec; add CI gates ([#256](https://github.com/bruchris/canvas-lms-mcp/issues/256)) ([422e7d4](https://github.com/bruchris/canvas-lms-mcp/commit/422e7d41ed26dbf75837144cdaa9b65b4ef52bef))
* **student-search:** cap concurrent Canvas API fan-out to 10 at a time ([#252](https://github.com/bruchris/canvas-lms-mcp/issues/252)) ([bab2234](https://github.com/bruchris/canvas-lms-mcp/commit/bab22347c9fd3062b053e76053d1c93f68bfc639))


### Miscellaneous

* **deps:** batch 9 minor/patch dependency bumps ([#251](https://github.com/bruchris/canvas-lms-mcp/issues/251)) ([d6eeeed](https://github.com/bruchris/canvas-lms-mcp/commit/d6eeeed0588d9dd02a567f86b28a6714b3ce57d7))
* **deps:** batch minor/patch bumps (13 packages, incl. zod runtime) ([#177](https://github.com/bruchris/canvas-lms-mcp/issues/177)) ([fd6eb0f](https://github.com/bruchris/canvas-lms-mcp/commit/fd6eb0f31cd493fa3eb0ec60677ac05872d71c89))
* **deps:** patch pnpm.overrides for 8 audit advisories ([#243](https://github.com/bruchris/canvas-lms-mcp/issues/243)) ([d1e9ef4](https://github.com/bruchris/canvas-lms-mcp/commit/d1e9ef4f2270f7a6599293d6feb1b0f6de0e2001))
* **deps:** refresh lockfile to clear audit advisories ([#203](https://github.com/bruchris/canvas-lms-mcp/issues/203)) ([254c3d5](https://github.com/bruchris/canvas-lms-mcp/commit/254c3d56fe251e23727711a09484227a7ba8b537))
* ignore .tmp scratch directory ([#171](https://github.com/bruchris/canvas-lms-mcp/issues/171)) ([3961ba5](https://github.com/bruchris/canvas-lms-mcp/commit/3961ba5c248b8e24e51b80acfeaa423974924b0a))
* **tools:** unify partial-failure fan-out envelope across write tools [BRU-1704] ([#205](https://github.com/bruchris/canvas-lms-mcp/issues/205)) ([6c121e3](https://github.com/bruchris/canvas-lms-mcp/commit/6c121e3b873ef7293bfad924012518660fb7e944))


### Documentation

* add project landing page for GitHub Pages ([#255](https://github.com/bruchris/canvas-lms-mcp/issues/255)) ([cffb82e](https://github.com/bruchris/canvas-lms-mcp/commit/cffb82eca8d5e43974d2f2202707ae2471886eda))
* allow issue-worker routine to auto-merge its own gated PRs ([#175](https://github.com/bruchris/canvas-lms-mcp/issues/175)) ([38835da](https://github.com/bruchris/canvas-lms-mcp/commit/38835da0fd6a62eed2ca68a957eff65ae2c04916))
* **marketing:** add July 2026 outreach draft for r/mcp, r/ClaudeAI, Show HN ([#253](https://github.com/bruchris/canvas-lms-mcp/issues/253)) ([17016a6](https://github.com/bruchris/canvas-lms-mcp/commit/17016a6acc5ca3116a077667aa1ff6c7d07a726e))
* **spec:** accessibility WCAG content-audit tool spec (spec for [#245](https://github.com/bruchris/canvas-lms-mcp/issues/245)) ([#247](https://github.com/bruchris/canvas-lms-mcp/issues/247)) ([a15b523](https://github.com/bruchris/canvas-lms-mcp/commit/a15b52360de766a764dffa2e5154efb952521aab))
* **spec:** audit course links — link/image audit tool (spec for [#218](https://github.com/bruchris/canvas-lms-mcp/issues/218)) ([3108642](https://github.com/bruchris/canvas-lms-mcp/commit/31086421a25a2a18c9434edd97fd5e5cbabcd71d))
* **spec:** content exports via content_exports API (spec for [#181](https://github.com/bruchris/canvas-lms-mcp/issues/181)) ([9d39159](https://github.com/bruchris/canvas-lms-mcp/commit/9d3915960bb8db0c43daf790edcb2ec5a0e57b4b))
* **spec:** course submission file manifest tool (spec for [#210](https://github.com/bruchris/canvas-lms-mcp/issues/210)) ([a4bb0fe](https://github.com/bruchris/canvas-lms-mcp/commit/a4bb0fe5f029b36995f8beb29e69ad61c2f10433))
* **spec:** course-setup health check tool (spec for [#200](https://github.com/bruchris/canvas-lms-mcp/issues/200)) ([9a63545](https://github.com/bruchris/canvas-lms-mcp/commit/9a63545fb8dd923737d1082aa37aa6e3d513fb09))
* **spec:** explain_grade tool — weighted grade reconciliation (spec for [#206](https://github.com/bruchris/canvas-lms-mcp/issues/206)) ([3e4d79d](https://github.com/bruchris/canvas-lms-mcp/commit/3e4d79d0fd208417eb7de47e6b7fd071905ad7c4))
* **spec:** explain_grading_policy tool — late/missing policy + group weights (spec for [#213](https://github.com/bruchris/canvas-lms-mcp/issues/213)) ([9db8d54](https://github.com/bruchris/canvas-lms-mcp/commit/9db8d54c7b6b739845ba9598cb3a69683c666061))
* **spec:** find student across courses tool spec (spec for [#235](https://github.com/bruchris/canvas-lms-mcp/issues/235)) ([#236](https://github.com/bruchris/canvas-lms-mcp/issues/236)) ([f3d1f0b](https://github.com/bruchris/canvas-lms-mcp/commit/f3d1f0b0ab0c22e3c9887e8e30e8fe5429afead3))
* **spec:** grade projection tool spec (spec for [#216](https://github.com/bruchris/canvas-lms-mcp/issues/216)) ([#217](https://github.com/bruchris/canvas-lms-mcp/issues/217)) ([8d39a7f](https://github.com/bruchris/canvas-lms-mcp/commit/8d39a7fe31e9daeedbb14edbddf15fc60d63d13a))
* **spec:** grade-by-question quiz review tool spec (spec for [#240](https://github.com/bruchris/canvas-lms-mcp/issues/240)) ([29a52de](https://github.com/bruchris/canvas-lms-mcp/commit/29a52dea546840de8159f2ed1586cf838f1e36d3))
* **spec:** grading standards tools — list, create, apply (spec for [#186](https://github.com/bruchris/canvas-lms-mcp/issues/186)) ([d092eed](https://github.com/bruchris/canvas-lms-mcp/commit/d092eed478e7b063159604a59415898390dd5951))
* **spec:** instructor needs-attention tooling design [BRU-1591] ([#173](https://github.com/bruchris/canvas-lms-mcp/issues/173)) ([e3cc531](https://github.com/bruchris/canvas-lms-mcp/commit/e3cc531e4484fd3ebf7657696730b45fe4ac0591))
* **spec:** New Quizzes accommodations tool spec (spec for [#224](https://github.com/bruchris/canvas-lms-mcp/issues/224)) ([e633f05](https://github.com/bruchris/canvas-lms-mcp/commit/e633f054131fb177221f64c68e9e1d5760edd193))
* **spec:** per-student assignment due-date/availability overrides (spec for [#197](https://github.com/bruchris/canvas-lms-mcp/issues/197)) ([0e65266](https://github.com/bruchris/canvas-lms-mcp/commit/0e652667ba02267f975762f2a932a21b819c7e28))
* **spec:** per-student quiz accommodations fan-out tools (spec for [#191](https://github.com/bruchris/canvas-lms-mcp/issues/191)) ([36734d2](https://github.com/bruchris/canvas-lms-mcp/commit/36734d201e5e6e425e090776c32a2592a8e4852e))
* **spec:** quiz link/image audit tool (spec for [#227](https://github.com/bruchris/canvas-lms-mcp/issues/227)) ([df1392f](https://github.com/bruchris/canvas-lms-mcp/commit/df1392ff36c2d211ea4d2e30032cbad2215be56d))
* **spec:** quiz submission event logs tool (spec for [#182](https://github.com/bruchris/canvas-lms-mcp/issues/182)) ([5303bfe](https://github.com/bruchris/canvas-lms-mcp/commit/5303bfe373ae30d224370fbe06957371cbd7159f))
* **spec:** reconcile tool count 133→144, stop recurring drift ([05c9f8c](https://github.com/bruchris/canvas-lms-mcp/commit/05c9f8c44b7a14cfe6662437d40f7785c459eb85))
* **spec:** student submission feedback tool (spec for [#230](https://github.com/bruchris/canvas-lms-mcp/issues/230)) ([3b45cbe](https://github.com/bruchris/canvas-lms-mcp/commit/3b45cbe1ab7021bbe203bdf6d4d1c99086cdec21))
* **spec:** submissions awaiting manual grading tool (spec for [#221](https://github.com/bruchris/canvas-lms-mcp/issues/221)) ([a978668](https://github.com/bruchris/canvas-lms-mcp/commit/a978668607a16531b25bffcf2aa8bad2f24af132))
* **spec:** submissions open past due tool spec (spec for [#237](https://github.com/bruchris/canvas-lms-mcp/issues/237)) ([08ec67e](https://github.com/bruchris/canvas-lms-mcp/commit/08ec67e0ab3e2f67f2b0985a72cf99e2992d80ee))
* **spec:** update tool inventory to 133 tools (+ per-domain tallies) [BRU-1706] ([#204](https://github.com/bruchris/canvas-lms-mcp/issues/204)) ([3cbbc58](https://github.com/bruchris/canvas-lms-mcp/commit/3cbbc583a67c0e92edcf92c2ed56319c2d97f185))
* update tool count 119→144, add 25 missing tools to inventory table ([#250](https://github.com/bruchris/canvas-lms-mcp/issues/250)) ([095dc40](https://github.com/bruchris/canvas-lms-mcp/commit/095dc40cbd38577ffa3eb8d7b7c63433f6e0d6c6))

## [1.22.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.21.0...canvas-lms-mcp-v1.22.0) (2026-06-11)


### Features

* **ui:** add view_course_structure interactive MCP Apps widget [BRU-1574] ([#170](https://github.com/bruchris/canvas-lms-mcp/issues/170)) ([2b66f1c](https://github.com/bruchris/canvas-lms-mcp/commit/2b66f1c0c16bdef2aea1110dde317e92a3fab57c))


### Documentation

* **spec:** MCP Apps spike for interactive course structure UI [BRU-1573] ([#168](https://github.com/bruchris/canvas-lms-mcp/issues/168)) ([b3c3f72](https://github.com/bruchris/canvas-lms-mcp/commit/b3c3f72340aceddc25fa8576604c82d8a53c0199))

## [1.21.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.20.0...canvas-lms-mcp-v1.21.0) (2026-06-04)


### Features

* **mcpb:** expose FERPA opt-in toggles in .mcpb user_config [BRU-1470] ([#166](https://github.com/bruchris/canvas-lms-mcp/issues/166)) ([c3abfb1](https://github.com/bruchris/canvas-lms-mcp/commit/c3abfb135a6b420821ad910d0ba578c45919a31f))

## [1.20.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.19.2...canvas-lms-mcp-v1.20.0) (2026-06-01)


### Features

* **tools:** add fields=slim projection to list_courses and list_assignments [BRU-1418] ([#164](https://github.com/bruchris/canvas-lms-mcp/issues/164)) ([c37a961](https://github.com/bruchris/canvas-lms-mcp/commit/c37a961192359f5a673b3aac1a3dad7f28ff7c8e))

## [1.19.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.19.1...canvas-lms-mcp-v1.19.2) (2026-05-30)


### Documentation

* **spec:** reconcile tool inventory and add FERPA mode + new tools [BRU-1376] ([#161](https://github.com/bruchris/canvas-lms-mcp/issues/161)) ([8b1c480](https://github.com/bruchris/canvas-lms-mcp/commit/8b1c480f53ad66955e759b66f5aee6a5fe59d753))

## [1.19.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.19.0...canvas-lms-mcp-v1.19.1) (2026-05-29)


### Miscellaneous

* **deps:** qs override (GHSA-q8mj-m7cp-5q26) + batch minor/patch bumps ([#160](https://github.com/bruchris/canvas-lms-mcp/issues/160)) ([9f1d205](https://github.com/bruchris/canvas-lms-mcp/commit/9f1d2056da58323dc5ec66bbb88a588e40f0e938))

## [1.19.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.18.0...canvas-lms-mcp-v1.19.0) (2026-05-28)


### Features

* **install:** ship .mcpb bundle for one-click install [BRU-1348] ([#159](https://github.com/bruchris/canvas-lms-mcp/issues/159)) ([6051ae8](https://github.com/bruchris/canvas-lms-mcp/commit/6051ae8d72273295f263d88fb389316f5a0de32c))


### Documentation

* update Canvas API doc links to Instructure Developer Portal ([#157](https://github.com/bruchris/canvas-lms-mcp/issues/157)) ([71f8699](https://github.com/bruchris/canvas-lms-mcp/commit/71f86995b3d44c3d93d0e8240d1cccfb7eecbd49))

## [1.18.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.17.0...canvas-lms-mcp-v1.18.0) (2026-05-25)


### Features

* **pseudonym:** wire Pseudonymizer into per-tool outputs [BRU-1268] ([#155](https://github.com/bruchris/canvas-lms-mcp/issues/155)) ([99d6153](https://github.com/bruchris/canvas-lms-mcp/commit/99d615323b03a97d321b22ff2c4bd5f8f57e9802))

## [1.17.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.16.0...canvas-lms-mcp-v1.17.0) (2026-05-25)


### Features

* **pseudonym:** add Pseudonymizer core, conditional resolve_pseudonym tool, FERPA mode [BRU-1266] ([#154](https://github.com/bruchris/canvas-lms-mcp/issues/154)) ([77dc2f7](https://github.com/bruchris/canvas-lms-mcp/commit/77dc2f710883cc424cb258d5165ae0f8ce1b4805))
* **tools:** add get_course_structure tool (module → items tree) [BRU-1265] ([#152](https://github.com/bruchris/canvas-lms-mcp/issues/152)) ([d85d0f5](https://github.com/bruchris/canvas-lms-mcp/commit/d85d0f53decbd455aebdcbb4b35d49640b47b073))


### Documentation

* **ferpa:** design opt-in student pseudonymization mode [BRU-1264] ([#151](https://github.com/bruchris/canvas-lms-mcp/issues/151)) ([7af3c83](https://github.com/bruchris/canvas-lms-mcp/commit/7af3c831e85a298f650f47d227f04f0b0a61156c))

## [1.16.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.15.6...canvas-lms-mcp-v1.16.0) (2026-05-25)


### Features

* **init:** config writers for JSON/TOML client configs [BRU-1223] ([#147](https://github.com/bruchris/canvas-lms-mcp/issues/147)) ([21bdc35](https://github.com/bruchris/canvas-lms-mcp/commit/21bdc35bd3a60b612fa7dcda7eebf101a77d0107))
* **init:** wizard orchestration with Canvas token validation [BRU-1223] ([#150](https://github.com/bruchris/canvas-lms-mcp/issues/150)) ([8c15700](https://github.com/bruchris/canvas-lms-mcp/commit/8c157002b29e1369aec80525f6324f3af989a0f9))


### Documentation

* replace per-client setup with canvas-lms-mcp init wizard [BRU-1223] ([#148](https://github.com/bruchris/canvas-lms-mcp/issues/148)) ([c73b31a](https://github.com/bruchris/canvas-lms-mcp/commit/c73b31a76a8ee9ee15c16d3376ccc3430f2c5375))

## [1.15.6](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.15.5...canvas-lms-mcp-v1.15.6) (2026-05-22)


### Documentation

* **specs:** decide init wizard scope — finish as MVP [BRU-1223] ([#144](https://github.com/bruchris/canvas-lms-mcp/issues/144)) ([24dfa60](https://github.com/bruchris/canvas-lms-mcp/commit/24dfa60763854eb3e9978167f656e54fa0da8967))

## [1.15.5](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.15.4...canvas-lms-mcp-v1.15.5) (2026-05-22)


### Miscellaneous

* **deps:** bump dev deps + override brace-expansion for GHSA-jxxr-4gwj-5jf2 ([#143](https://github.com/bruchris/canvas-lms-mcp/issues/143)) ([3ddc317](https://github.com/bruchris/canvas-lms-mcp/commit/3ddc317fb743dd3c16818070297f994797d5f433))

## [1.15.4](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.15.3...canvas-lms-mcp-v1.15.4) (2026-05-21)


### Bug Fixes

* **tools:** drop enrollment_role_id from list_courses to avoid empty results [GH-138] ([#139](https://github.com/bruchris/canvas-lms-mcp/issues/139)) ([cd04579](https://github.com/bruchris/canvas-lms-mcp/commit/cd045791b23ed3291d4a9b4dc84be69c298c12f9))

## [1.15.3](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.15.2...canvas-lms-mcp-v1.15.3) (2026-05-21)


### Bug Fixes

* **ci:** shorten server.json description to 78 chars; harden registry-publish job ([#140](https://github.com/bruchris/canvas-lms-mcp/issues/140)) ([7b1e803](https://github.com/bruchris/canvas-lms-mcp/commit/7b1e80338831a4d76b3b68356ab4fe09f095546d))

## [1.15.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.15.1...canvas-lms-mcp-v1.15.2) (2026-05-18)


### CI/CD

* add MCP Registry publish step to release workflow [BRU-1144] ([#135](https://github.com/bruchris/canvas-lms-mcp/issues/135)) ([0d836ce](https://github.com/bruchris/canvas-lms-mcp/commit/0d836ce9dfc3d7f914b717c87dbf205a2bd3ba62))
* authenticate mcp-publisher GitHub API call to avoid rate-limit [BRU-1145] ([#137](https://github.com/bruchris/canvas-lms-mcp/issues/137)) ([cd45269](https://github.com/bruchris/canvas-lms-mcp/commit/cd4526976e84b9cd8f533451befcf9335386bbca))

## [1.15.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.15.0...canvas-lms-mcp-v1.15.1) (2026-05-15)


### Miscellaneous

* **deps:** bump dev dependencies (eslint, typescript-eslint, vitest, @types/node, tsx, zod) ([#131](https://github.com/bruchris/canvas-lms-mcp/issues/131)) ([491756d](https://github.com/bruchris/canvas-lms-mcp/commit/491756d0307263ce640a240f2a621cd97d25f470))
* **deps:** override fast-uri to ^3.1.2 for GHSA-v39h-62p7-jpjc ([#130](https://github.com/bruchris/canvas-lms-mcp/issues/130)) ([8ebb321](https://github.com/bruchris/canvas-lms-mcp/commit/8ebb321d6a1fe1622a3df6b6c4d22597484b69ee))


### Documentation

* **spec:** reconcile tool inventory to 115 + document New Quizzes domain ([#133](https://github.com/bruchris/canvas-lms-mcp/issues/133)) ([68e19db](https://github.com/bruchris/canvas-lms-mcp/commit/68e19dbcb53a0704dca9dff0995e9b2bacd1b20f))

## [1.15.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.14.2...canvas-lms-mcp-v1.15.0) (2026-05-13)


### Features

* **canvas:** add NewQuizzesModule client + types + facade wiring [BRU-1045] ([#127](https://github.com/bruchris/canvas-lms-mcp/issues/127)) ([f7083c1](https://github.com/bruchris/canvas-lms-mcp/commit/f7083c1beb4fb3b3925fdb980efa1d8f6b2a5a04))
* **tools:** add New Quizzes MCP tools + formatError LTI discriminator [BRU-1046] ([#128](https://github.com/bruchris/canvas-lms-mcp/issues/128)) ([11da0a8](https://github.com/bruchris/canvas-lms-mcp/commit/11da0a8f3ac5ff6d1650bfee4942ddf32e60f081))


### Documentation

* New Quizzes README + spec linkage + headline fix [BRU-1047] ([#129](https://github.com/bruchris/canvas-lms-mcp/issues/129)) ([5835054](https://github.com/bruchris/canvas-lms-mcp/commit/5835054c2bb6e88ebbf432190909c762a1d4854e))
* **spec:** add New Quizzes API tool design [BRU-1044] ([#125](https://github.com/bruchris/canvas-lms-mcp/issues/125)) ([4692477](https://github.com/bruchris/canvas-lms-mcp/commit/469247709d1233c2cfa4ed56b59cf25c399dbe21))

## [1.14.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.14.1...canvas-lms-mcp-v1.14.2) (2026-05-08)


### Miscellaneous

* **deps:** bump dev dependencies (eslint, [@typescript-eslint](https://github.com/typescript-eslint), @types/node, zod) ([#121](https://github.com/bruchris/canvas-lms-mcp/issues/121)) ([1a8a957](https://github.com/bruchris/canvas-lms-mcp/commit/1a8a957fbc608c9db67e76055973f8712d052177))
* **deps:** bump hono and ip-address overrides for moderate advisories ([#120](https://github.com/bruchris/canvas-lms-mcp/issues/120)) ([6299d14](https://github.com/bruchris/canvas-lms-mcp/commit/6299d1458790dd9d56e5859ac8ab9fe79a074e7e))


### Documentation

* reconcile tool inventory documentation ([#122](https://github.com/bruchris/canvas-lms-mcp/issues/122)) ([7e58f84](https://github.com/bruchris/canvas-lms-mcp/commit/7e58f84cccc25bfb721d1c37a181f4362454c4cb))

## [1.14.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.14.0...canvas-lms-mcp-v1.14.1) (2026-05-08)


### Miscellaneous

* **http:** drop dead Mcp-Session-Id from CORS headers ([#118](https://github.com/bruchris/canvas-lms-mcp/issues/118)) ([4bebc07](https://github.com/bruchris/canvas-lms-mcp/commit/4bebc07961b2888bddd5aa522acd44a2a1c9703f))

## [1.14.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.13.0...canvas-lms-mcp-v1.14.0) (2026-05-07)


### Features

* **release:** chain AI enrichment as needs: job with backfill support [BRU-969] ([#115](https://github.com/bruchris/canvas-lms-mcp/issues/115)) ([58f5e86](https://github.com/bruchris/canvas-lms-mcp/commit/58f5e8654986962bd97b101987407e54f202bf35))


### Bug Fixes

* **ci:** remove workflow_dispatch clause from npm-publish if-gate ([#117](https://github.com/bruchris/canvas-lms-mcp/issues/117)) ([7de1839](https://github.com/bruchris/canvas-lms-mcp/commit/7de1839370f9bcd98df220fda0642a2875edd538))

## [1.13.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.12.0...canvas-lms-mcp-v1.13.0) (2026-05-07)


### Features

* **init:** add CLI wizard core infrastructure (BRU-952) ([#112](https://github.com/bruchris/canvas-lms-mcp/issues/112)) ([8515259](https://github.com/bruchris/canvas-lms-mcp/commit/8515259c971e5d3fcf11c1711a8c41f6265b9993))


### Bug Fixes

* **init:** remove dead-code ternary and redundant if in mkdir [BRU-954] ([#113](https://github.com/bruchris/canvas-lms-mcp/issues/113)) ([fcbd015](https://github.com/bruchris/canvas-lms-mcp/commit/fcbd015ec485f37014549e104a0510bc9e312d4f))


### Documentation

* **specs:** design CLI setup wizard (npx canvas-lms-mcp init) [BRU-785] ([#109](https://github.com/bruchris/canvas-lms-mcp/issues/109)) ([171d5de](https://github.com/bruchris/canvas-lms-mcp/commit/171d5dec6499679e5d68e7a84d707e1532d49371))
* **specs:** rename --version flag to --pin in CLI wizard spec [BRU-785] ([#111](https://github.com/bruchris/canvas-lms-mcp/issues/111)) ([7f9a0dc](https://github.com/bruchris/canvas-lms-mcp/commit/7f9a0dc2a08f53b9d0fc317f9bbcc1ae5b61a5a6))

## [1.12.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.11.1...canvas-lms-mcp-v1.12.0) (2026-05-06)


### Features

* **rubrics:** add create_rubric tool with bracket-notation form-data ([#106](https://github.com/bruchris/canvas-lms-mcp/issues/106)) ([e53946e](https://github.com/bruchris/canvas-lms-mcp/commit/e53946e893c13c547079ed4835ba8126d5447e97))


### Bug Fixes

* **tests:** update registry test description to 107 tools ([#108](https://github.com/bruchris/canvas-lms-mcp/issues/108)) ([19ce048](https://github.com/bruchris/canvas-lms-mcp/commit/19ce0480d11298c665dbf819e9208ef0880975cb))


### Documentation

* **tools:** add permanence notes to delete-tool descriptions ([#105](https://github.com/bruchris/canvas-lms-mcp/issues/105)) ([dba4397](https://github.com/bruchris/canvas-lms-mcp/commit/dba4397bf36b8403d13c1b8facf1c641725a3167))

## [1.11.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.11.0...canvas-lms-mcp-v1.11.1) (2026-05-02)


### Documentation

* **skills:** add skills.sh publication research notes ([#103](https://github.com/bruchris/canvas-lms-mcp/issues/103)) ([eea34d0](https://github.com/bruchris/canvas-lms-mcp/commit/eea34d01c49da0077ae45442d2cf39cec2e4f084))

## [1.11.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.10.1...canvas-lms-mcp-v1.11.0) (2026-05-01)


### Features

* **skills:** add Batch 2 Canvas skill files (discussion, quiz, pulse, syllabus) ([#101](https://github.com/bruchris/canvas-lms-mcp/issues/101)) ([ca7203f](https://github.com/bruchris/canvas-lms-mcp/commit/ca7203fd09a78ef8b3c636cb1aaec092a3762946))
* **skills:** add Batch 3 Canvas skill files (peer-review-tracker, admin-roster) ([#102](https://github.com/bruchris/canvas-lms-mcp/issues/102)) ([88ed233](https://github.com/bruchris/canvas-lms-mcp/commit/88ed2338bbd6d0c705fcf1a57da5a470e957ff5f))


### Documentation

* **skills:** add 5 P0 skill files — batch 1 (BRU-804) ([#100](https://github.com/bruchris/canvas-lms-mcp/issues/100)) ([ed780ff](https://github.com/bruchris/canvas-lms-mcp/commit/ed780ff77293e23715a2a68b1d3250b830e40685))
* **skills:** plan for canvas skills catalog expansion (BRU-801) ([#98](https://github.com/bruchris/canvas-lms-mcp/issues/98)) ([c6004ab](https://github.com/bruchris/canvas-lms-mcp/commit/c6004ab970e0e7ea14d27842121abd48bda3d5ee))

## [1.10.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.10.0...canvas-lms-mcp-v1.10.1) (2026-05-01)


### Bug Fixes

* **users:** read User-Agent version from package.json in generated client ([#94](https://github.com/bruchris/canvas-lms-mcp/issues/94)) ([54e3308](https://github.com/bruchris/canvas-lms-mcp/commit/54e3308a8b3e99b57399569bb93b97b43d2cd1d3))


### Miscellaneous

* **canvas:** retire generated client prototype ([#97](https://github.com/bruchris/canvas-lms-mcp/issues/97)) ([bad1a22](https://github.com/bruchris/canvas-lms-mcp/commit/bad1a223f18a6568ddef591d81e421ab734c34b9)), closes [#78](https://github.com/bruchris/canvas-lms-mcp/issues/78)
* **deps:** bump typescript-eslint to 8.59.1, zod to 4.4.1 ([#95](https://github.com/bruchris/canvas-lms-mcp/issues/95)) ([e6b403d](https://github.com/bruchris/canvas-lms-mcp/commit/e6b403dee4aacdb3bfe82e6d74c4422ecc253a2d))

## [1.10.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.9.0...canvas-lms-mcp-v1.10.0) (2026-04-29)


### Features

* **files:** add download_file MCP tool to fetch file content ([#92](https://github.com/bruchris/canvas-lms-mcp/issues/92)) ([ba90e0d](https://github.com/bruchris/canvas-lms-mcp/commit/ba90e0db8c469c1b3b25eb92e879358beadc8437))

## [1.9.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.8.1...canvas-lms-mcp-v1.9.0) (2026-04-27)


### Features

* add Canvas agent skills bundle for skills.sh distribution ([#90](https://github.com/bruchris/canvas-lms-mcp/issues/90)) ([178901f](https://github.com/bruchris/canvas-lms-mcp/commit/178901f313211b4e12f390acd53f5315b26928dd)), closes [#88](https://github.com/bruchris/canvas-lms-mcp/issues/88)

## [1.8.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.8.0...canvas-lms-mcp-v1.8.1) (2026-04-27)


### Bug Fixes

* read User-Agent and MCP server version from package.json ([#86](https://github.com/bruchris/canvas-lms-mcp/issues/86)) ([e417e8b](https://github.com/bruchris/canvas-lms-mcp/commit/e417e8b4144f4122ee23021cd7807e87781cd01b))

## [1.8.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.7.0...canvas-lms-mcp-v1.8.0) (2026-04-24)


### Features

* publish TypeScript declarations (.d.ts) with npm package ([#82](https://github.com/bruchris/canvas-lms-mcp/issues/82)) ([4adab2c](https://github.com/bruchris/canvas-lms-mcp/commit/4adab2cb125d1455a7866f87f8a83663092d6791))


### Miscellaneous

* **deps:** bump dev dependencies (vitest, eslint, prettier, typescript, typescript-eslint) ([#81](https://github.com/bruchris/canvas-lms-mcp/issues/81)) ([fb43774](https://github.com/bruchris/canvas-lms-mcp/commit/fb43774b16943971f5de47dd3b4aff9cb2e05cd2))

## [1.7.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.6.0...canvas-lms-mcp-v1.7.0) (2026-04-23)


### Features

* scoped generated Canvas client prototype for users domain ([#78](https://github.com/bruchris/canvas-lms-mcp/issues/78)) ([#79](https://github.com/bruchris/canvas-lms-mcp/issues/79)) ([5db44ba](https://github.com/bruchris/canvas-lms-mcp/commit/5db44bac33ac3ffb560ddf8380d95df0fa1ac886))

## [1.6.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.5.0...canvas-lms-mcp-v1.6.0) (2026-04-22)


### Features

* expose Canvas include[] and standard query params on list/get tools ([#76](https://github.com/bruchris/canvas-lms-mcp/issues/76)) ([54eaff2](https://github.com/bruchris/canvas-lms-mcp/commit/54eaff29d75b093467d72fa98493c13e6ffada43))

## [1.5.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.4.2...canvas-lms-mcp-v1.5.0) (2026-04-22)


### Features

* add read-only gradebook history tools ([#73](https://github.com/bruchris/canvas-lms-mcp/issues/73)) ([ebfbd0d](https://github.com/bruchris/canvas-lms-mcp/commit/ebfbd0de65b670f87bdcb444f025c4b51281c0c0))


### Documentation

* add Canvas authentication modes design ([#72](https://github.com/bruchris/canvas-lms-mcp/issues/72)) ([c803867](https://github.com/bruchris/canvas-lms-mcp/commit/c8038676cdd194233e1a29c544e72a2d8533429d))

## [1.4.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.4.1...canvas-lms-mcp-v1.4.2) (2026-04-21)


### Documentation

* add first workflow packs ([#70](https://github.com/bruchris/canvas-lms-mcp/issues/70)) ([2f0944d](https://github.com/bruchris/canvas-lms-mcp/commit/2f0944d8d7963a12e4d914e4d84301f2f8e8f1fe))

## [1.4.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.4.0...canvas-lms-mcp-v1.4.1) (2026-04-21)


### Bug Fixes

* harden generated discovery manifests ([#68](https://github.com/bruchris/canvas-lms-mcp/issues/68)) ([ef46b5b](https://github.com/bruchris/canvas-lms-mcp/commit/ef46b5b7a0111dfbdc64c188d7a11648ceccaf84))

## [1.4.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.3.0...canvas-lms-mcp-v1.4.0) (2026-04-20)


### Features

* add generated discovery manifests ([#65](https://github.com/bruchris/canvas-lms-mcp/issues/65)) ([689cd9b](https://github.com/bruchris/canvas-lms-mcp/commit/689cd9b5a24a485fc8cfc985e5db473fc7927b21))

## [1.3.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.2.2...canvas-lms-mcp-v1.3.0) (2026-04-20)


### Features

* add read-only outcomes tools ([#63](https://github.com/bruchris/canvas-lms-mcp/issues/63)) ([49ff1ba](https://github.com/bruchris/canvas-lms-mcp/commit/49ff1bafaceb9b895ecdf1b0e9007fd0e509f41a))


### Documentation

* add ChatGPT app compatibility mode design spec ([#62](https://github.com/bruchris/canvas-lms-mcp/issues/62)) ([6d5dab8](https://github.com/bruchris/canvas-lms-mcp/commit/6d5dab8481788f93da7b585d114d2bf6f09abb54))

## [1.2.2](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.2.1...canvas-lms-mcp-v1.2.2) (2026-04-19)


### Documentation

* add skill-focused tooling opportunities brief ([#58](https://github.com/bruchris/canvas-lms-mcp/issues/58)) ([ec6463f](https://github.com/bruchris/canvas-lms-mcp/commit/ec6463f0f5137d3c423589ebac486c3d90e1cde4))

## [1.2.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.2.0...canvas-lms-mcp-v1.2.1) (2026-04-19)


### Documentation

* add hosted-service feasibility note ([#57](https://github.com/bruchris/canvas-lms-mcp/issues/57)) ([5074f8c](https://github.com/bruchris/canvas-lms-mcp/commit/5074f8c6dbb53b42ebe2e2d3072d2d720c387034))
* add skill tooling comparison against canvas-mcp ([#60](https://github.com/bruchris/canvas-lms-mcp/issues/60)) ([8095109](https://github.com/bruchris/canvas-lms-mcp/commit/8095109abb7f29f13fe7a6b77655c1e0af552463))

## [1.2.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.1.1...canvas-lms-mcp-v1.2.0) (2026-04-19)


### Features

* add mcpName for Official MCP Registry publishing ([#55](https://github.com/bruchris/canvas-lms-mcp/issues/55)) ([8392979](https://github.com/bruchris/canvas-lms-mcp/commit/839297924a97bc9fe938f1f76814d78bad709487))

## [1.1.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v1.1.0...canvas-lms-mcp-v1.1.1) (2026-04-18)


### Documentation

* update tool counts from 46 to 95 across README, npm, and Smithery ([#53](https://github.com/bruchris/canvas-lms-mcp/issues/53)) ([c60b917](https://github.com/bruchris/canvas-lms-mcp/commit/c60b91768c8acaed82994966ed91dc5ce4177cd8))

## [1.1.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.6.0...canvas-lms-mcp-v1.1.0) (2026-04-17)


### Bug Fixes

* **release:** prepare first unscoped npm publish ([#50](https://github.com/bruchris/canvas-lms-mcp/issues/50)) ([fdc599b](https://github.com/bruchris/canvas-lms-mcp/commit/fdc599b65ef0d6be179b3021fa366f0a9edf4099))


### Documentation

* add contribution and PR governance guidance ([#51](https://github.com/bruchris/canvas-lms-mcp/issues/51)) ([76963ca](https://github.com/bruchris/canvas-lms-mcp/commit/76963caca80eb7b2ff25d6160112cf1f48cee286))

## [0.6.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.5.1...canvas-lms-mcp-v0.6.0) (2026-04-17)


### ⚠ BREAKING CHANGES

* rename package to unscoped canvas-lms-mcp ([#48](https://github.com/bruchris/canvas-lms-mcp/issues/48))

### Features

* rename package to unscoped canvas-lms-mcp ([#48](https://github.com/bruchris/canvas-lms-mcp/issues/48)) ([d923f70](https://github.com/bruchris/canvas-lms-mcp/commit/d923f70c0c57a6509d06d5052893d7d9d53557c3))

## [0.5.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.5.0...canvas-lms-mcp-v0.5.1) (2026-04-17)


### Bug Fixes

* **ci:** restore npm token for release publish ([#45](https://github.com/bruchris/canvas-lms-mcp/issues/45)) ([9392e7e](https://github.com/bruchris/canvas-lms-mcp/commit/9392e7e73f0bdec8b3fc385fe18e46c0384f0057))


### CI/CD

* add trusted publishing release mode ([#47](https://github.com/bruchris/canvas-lms-mcp/issues/47)) ([90e62f0](https://github.com/bruchris/canvas-lms-mcp/commit/90e62f095706ef58982f9023bd66204a85f956bb))

## [0.5.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.4.1...canvas-lms-mcp-v0.5.0) (2026-04-17)


### Features

* add Account & Admin domain with 6 tools ([#28](https://github.com/bruchris/canvas-lms-mcp/issues/28)) ([ab2d4d5](https://github.com/bruchris/canvas-lms-mcp/commit/ab2d4d537ee4f770518717ac9f2f8a50eb7bb639))
* add Assignment CRUD tools (create/update/delete) ([#29](https://github.com/bruchris/canvas-lms-mcp/issues/29)) ([1b2d1b4](https://github.com/bruchris/canvas-lms-mcp/commit/1b2d1b4c9baa32045e3d18cf2bdd3b89a031318b))
* add create_course and update_course tools ([#30](https://github.com/bruchris/canvas-lms-mcp/issues/30)) ([e18a42c](https://github.com/bruchris/canvas-lms-mcp/commit/e18a42c6e52b8aac740bc58628710baf26be3765))
* add Dashboard & Notifications domain (+4 tools) ([#35](https://github.com/bruchris/canvas-lms-mcp/issues/35)) ([3755b26](https://github.com/bruchris/canvas-lms-mcp/commit/3755b26ea1929a56742785ea68c1c96b48acbf88))
* add Module & Page CRUD tools (+6 tools) ([#31](https://github.com/bruchris/canvas-lms-mcp/issues/31)) ([600c9f8](https://github.com/bruchris/canvas-lms-mcp/commit/600c9f83ba5499152d955ffb375963a952deef5c))
* add Search & Analytics tools (+4 tools) ([#38](https://github.com/bruchris/canvas-lms-mcp/issues/38)) ([0a9fc3a](https://github.com/bruchris/canvas-lms-mcp/commit/0a9fc3aa58e45354bcff54d223e6a89f9cf5597f))
* add search_users, list_course_users, enroll_user, remove_enrollment tools ([#34](https://github.com/bruchris/canvas-lms-mcp/issues/34)) ([699c6cb](https://github.com/bruchris/canvas-lms-mcp/commit/699c6cb462261e05daf096fbeb1d99bb8b1374d7))
* add Student self-service tools (+4 tools) ([#36](https://github.com/bruchris/canvas-lms-mcp/issues/36)) ([b4cdb1b](https://github.com/bruchris/canvas-lms-mcp/commit/b4cdb1b229172f08c2ad6daf05f1fb0c26b2bf32))
* add upload_file, delete_file, create_calendar_event, update_calendar_event (+4 tools) ([#37](https://github.com/bruchris/canvas-lms-mcp/issues/37)) ([72c7d16](https://github.com/bruchris/canvas-lms-mcp/commit/72c7d16ea8e4ee3e913a3a03af5544d144995676))
* **conversations:** add get_conversation and get_conversation_unread_count tools ([#39](https://github.com/bruchris/canvas-lms-mcp/issues/39)) ([b603d16](https://github.com/bruchris/canvas-lms-mcp/commit/b603d16b5e8a78223f1586dc66d5eb2a18508764))
* **discussions:** add create/update/delete CRUD tools ([#33](https://github.com/bruchris/canvas-lms-mcp/issues/33)) ([54a30ae](https://github.com/bruchris/canvas-lms-mcp/commit/54a30aed08a64dc340f3478108b5d8b54b99a051))


### Bug Fixes

* **analytics:** exhaustive switch, formatError in warnings, Promise.allSettled partial failure ([#41](https://github.com/bruchris/canvas-lms-mcp/issues/41)) ([4b467ef](https://github.com/bruchris/canvas-lms-mcp/commit/4b467ef52573189f02abdc577684df6442949c34))
* restore vitest coverage provider ([#43](https://github.com/bruchris/canvas-lms-mcp/issues/43)) ([9391e8e](https://github.com/bruchris/canvas-lms-mcp/commit/9391e8e5dfb569b295d4891eea4b32f027d94af7))


### Miscellaneous

* add name and description to smithery.yaml for marketplace listing ([#40](https://github.com/bruchris/canvas-lms-mcp/issues/40)) ([0ad6ae6](https://github.com/bruchris/canvas-lms-mcp/commit/0ad6ae6a3a5a750a3e894a3e11ae0dd85e4b83a8))
* pin patched hono dependency ([#42](https://github.com/bruchris/canvas-lms-mcp/issues/42)) ([6f06ef9](https://github.com/bruchris/canvas-lms-mcp/commit/6f06ef927fe8021af84cb62787b27fec1715c926))


### Documentation

* README overhaul — tagline, badges, comparison table ([#25](https://github.com/bruchris/canvas-lms-mcp/issues/25)) ([b366bbb](https://github.com/bruchris/canvas-lms-mcp/commit/b366bbbaea2650eadf6e9d4cef04a756c8d26c2a))
* reconcile tool inventory documentation ([#44](https://github.com/bruchris/canvas-lms-mcp/issues/44)) ([f326f94](https://github.com/bruchris/canvas-lms-mcp/commit/f326f94578b4b64687e98d23e8a0d1b06ada8bba))
* update Smithery listing copy with TypeScript-first description ([#26](https://github.com/bruchris/canvas-lms-mcp/issues/26)) ([72c5318](https://github.com/bruchris/canvas-lms-mcp/commit/72c5318a5b702dc523bb31a5dbe2fd3bc48587a0))

## [0.4.1](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.4.0...canvas-lms-mcp-v0.4.1) (2026-04-16)


### Miscellaneous

* improve npm and GitHub discoverability ([#23](https://github.com/bruchris/canvas-lms-mcp/issues/23)) ([edefb7c](https://github.com/bruchris/canvas-lms-mcp/commit/edefb7cb51e6b3a02b6747bc11c177b7e1bbe093))
* migrate npm publish to Trusted Publishing (OIDC) ([#22](https://github.com/bruchris/canvas-lms-mcp/issues/22)) ([217253b](https://github.com/bruchris/canvas-lms-mcp/commit/217253b832c77ff4332a946f21974039d1590b00))
* update npm description and keywords for discoverability ([#27](https://github.com/bruchris/canvas-lms-mcp/issues/27)) ([79a4541](https://github.com/bruchris/canvas-lms-mcp/commit/79a4541dcc01f593debca81d8707eabf06766bbf))

## [0.4.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.3.0...canvas-lms-mcp-v0.4.0) (2026-04-16)


### ⚠ BREAKING CHANGES

* package install path temporarily moved to the scoped package

### Features

* rename package to scoped package ([#20](https://github.com/bruchris/canvas-lms-mcp/issues/20)) ([1dede1d](https://github.com/bruchris/canvas-lms-mcp/commit/1dede1d4fc59d0e2fc24b7301a8cd1d020e699c3))

## [0.3.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.2.0...canvas-lms-mcp-v0.3.0) (2026-04-15)


### Features

* add smithery.yaml for Smithery registry listing ([#18](https://github.com/bruchris/canvas-lms-mcp/issues/18)) ([d8d2175](https://github.com/bruchris/canvas-lms-mcp/commit/d8d2175f6a84c36b9cea856c9a06d803839efb7d))

## [0.2.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.1.0...canvas-lms-mcp-v0.2.0) (2026-04-15)


### Features

* add custom_grade_status_id to CanvasSubmission type ([#14](https://github.com/bruchris/canvas-lms-mcp/issues/14)) ([a1a6290](https://github.com/bruchris/canvas-lms-mcp/commit/a1a6290fbd4a14bdc8bce3552eebf19a4766cab3))
* add Peer Reviews domain ([#16](https://github.com/bruchris/canvas-lms-mcp/issues/16)) ([7145426](https://github.com/bruchris/canvas-lms-mcp/commit/714542675b7c37b024b86bc824351deff064af6a))


### Bug Fixes

* prevent GET requests with body payloads in CanvasHttpClient ([#13](https://github.com/bruchris/canvas-lms-mcp/issues/13)) ([9ec037c](https://github.com/bruchris/canvas-lms-mcp/commit/9ec037ce0114ffa42abcc8155bfc0fcf6011abc2))


### Documentation

* add one-liner MCP setup commands to README ([#17](https://github.com/bruchris/canvas-lms-mcp/issues/17)) ([2422071](https://github.com/bruchris/canvas-lms-mcp/commit/242207190912476ffac879910743ab163a9b5686))

## [0.1.0](https://github.com/bruchris/canvas-lms-mcp/compare/canvas-lms-mcp-v0.0.1...canvas-lms-mcp-v0.1.0) (2026-04-13)


### Features

* add AI-enriched release notes workflow and script ([#12](https://github.com/bruchris/canvas-lms-mcp/issues/12)) ([71a31ad](https://github.com/bruchris/canvas-lms-mcp/commit/71a31ad4a69ef16921c1d0b30ce8b7b9e10a91f5))
* add Canvas HTTP client with pagination and error handling ([#1](https://github.com/bruchris/canvas-lms-mcp/issues/1)) ([565c021](https://github.com/bruchris/canvas-lms-mcp/commit/565c0211ee9aa3b6a2c7102d5d5c014370835110))
* complete Canvas LMS MCP server implementation ([#5](https://github.com/bruchris/canvas-lms-mcp/issues/5)) ([eb76b3f](https://github.com/bruchris/canvas-lms-mcp/commit/eb76b3f65fb28451518e1cd63e42f20fb500649c))
* initialize canvas-lms-mcp project ([82627e3](https://github.com/bruchris/canvas-lms-mcp/commit/82627e394476d9957212112c28839858cdcd08cd))


### Bug Fixes

* address PR [#5](https://github.com/bruchris/canvas-lms-mcp/issues/5) review findings ([#9](https://github.com/bruchris/canvas-lms-mcp/issues/9)) ([164e6e2](https://github.com/bruchris/canvas-lms-mcp/commit/164e6e2c41b379d49ded1567734b9d02815751be))
* **ci:** remove duplicate pnpm version specification ([6600a6d](https://github.com/bruchris/canvas-lms-mcp/commit/6600a6d1e902e5094bdd756040b7bfbf033b8fb6))


### Documentation

* add comprehensive end-user documentation ([#7](https://github.com/bruchris/canvas-lms-mcp/issues/7)) ([4183d09](https://github.com/bruchris/canvas-lms-mcp/commit/4183d098d684a2426780796f1e0595ec6038da9d))
* correct tool counts and add list_quizzes to spec ([#10](https://github.com/bruchris/canvas-lms-mcp/issues/10)) ([fef2b6d](https://github.com/bruchris/canvas-lms-mcp/commit/fef2b6d2ff69ee6bb87779550e80bd582b674e19))
