# Changelog

## [1.84.2](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.84.1...v1.84.2) (2026-12-30)


### Continuous Integration

* run release-please on the org GitHub App's token, so CI runs on release pull requests ([#1634](https://github.com/clevercanary/hca-atlas-tracker/issues/1634)) ([#1829](https://github.com/clevercanary/hca-atlas-tracker/issues/1829)) ([1764285](https://github.com/clevercanary/hca-atlas-tracker/commit/1764285b20028595b9b732add6ccd761ce2b64fd))

## [1.84.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.84.0...v1.84.1) (2026-12-19)


### Bug Fixes

* draw the validation summary and status dashboard chips with `IconStatusChip` ([#1811](https://github.com/clevercanary/hca-atlas-tracker/issues/1811)) ([#1814](https://github.com/clevercanary/hca-atlas-tracker/issues/1814)) ([b99cc99](https://github.com/clevercanary/hca-atlas-tracker/commit/b99cc99995c5fe33ccad6722d94933b489cc5332))


### Chores

* **deps-dev:** bump semver from 6.3.1 to 6.3.2 ([#1824](https://github.com/clevercanary/hca-atlas-tracker/issues/1824)) ([c645b38](https://github.com/clevercanary/hca-atlas-tracker/commit/c645b38863e2695ea9bbfe720b61b2dafaaf8889))
* **deps:** bump dompurify from 3.4.17 to 3.5.1 ([#1797](https://github.com/clevercanary/hca-atlas-tracker/issues/1797)) ([900894c](https://github.com/clevercanary/hca-atlas-tracker/commit/900894cae936eef717549b0b9cfc526dca161599))
* **deps:** bump googleapis from 146.0.0 to 191.0.0 ([#1757](https://github.com/clevercanary/hca-atlas-tracker/issues/1757)) ([0452413](https://github.com/clevercanary/hca-atlas-tracker/commit/04524132125a2a77da9875bfc0363320b2b49912))
* override `glob` to 14 to clear GHSA-qxr8-q827-836c and GHSA-c6wh-w8c3-cv3g ([#1778](https://github.com/clevercanary/hca-atlas-tracker/issues/1778)) ([#1825](https://github.com/clevercanary/hca-atlas-tracker/issues/1825)) ([7d4c441](https://github.com/clevercanary/hca-atlas-tracker/commit/7d4c441b6922e58c63e5180c8c144cc81f03f86a))
* override `glob` to 14 to clear two advisories ([#1778](https://github.com/clevercanary/hca-atlas-tracker/issues/1778)) ([7d4c441](https://github.com/clevercanary/hca-atlas-tracker/commit/7d4c441b6922e58c63e5180c8c144cc81f03f86a))
* update Node from 22.13.0 to 22.24.0 ([#1818](https://github.com/clevercanary/hca-atlas-tracker/issues/1818)) ([0ce6067](https://github.com/clevercanary/hca-atlas-tracker/commit/0ce6067fc45e874eecba0553dc2fd670bfd151b7))
* upgrade findable-ui to v65 and MUI to v9 ([#1821](https://github.com/clevercanary/hca-atlas-tracker/issues/1821)) ([#1823](https://github.com/clevercanary/hca-atlas-tracker/issues/1823)) ([a2fc750](https://github.com/clevercanary/hca-atlas-tracker/commit/a2fc750e7efeb57cf8f2af6d31108e06d0921ee9))


### Tests

* cover `dompurify` and `googleapis` uses, and fix the `googleapis` mock types ([#1813](https://github.com/clevercanary/hca-atlas-tracker/issues/1813)) ([#1819](https://github.com/clevercanary/hca-atlas-tracker/issues/1819)) ([5eb2a66](https://github.com/clevercanary/hca-atlas-tracker/commit/5eb2a66446a178bf3f87585a8eb5f881d4bc8e39))


### Build System

* update Node from 22.13.0 to 22.24.0 ([#1818](https://github.com/clevercanary/hca-atlas-tracker/issues/1818)) ([#1820](https://github.com/clevercanary/hca-atlas-tracker/issues/1820)) ([0ce6067](https://github.com/clevercanary/hca-atlas-tracker/commit/0ce6067fc45e874eecba0553dc2fd670bfd151b7))

## [1.84.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.83.0...v1.84.0) (2026-12-05)


### Features

* add HCA Schema Validator links to the Help & Documentation menu ([#1655](https://github.com/clevercanary/hca-atlas-tracker/issues/1655)) ([2cf3d1c](https://github.com/clevercanary/hca-atlas-tracker/commit/2cf3d1c3c20e942bad319be36163eff398711d9f)), closes [#1654](https://github.com/clevercanary/hca-atlas-tracker/issues/1654)
* disable the unlink icon while an unlink is in flight ([#1603](https://github.com/clevercanary/hca-atlas-tracker/issues/1603)) ([#1622](https://github.com/clevercanary/hca-atlas-tracker/issues/1622)) ([bca13d7](https://github.com/clevercanary/hca-atlas-tracker/commit/bca13d7620dc7f02cb8d5dec42b027283a7fc6a6))
* highlight linked source dataset rows on hover ([#1601](https://github.com/clevercanary/hca-atlas-tracker/issues/1601)) ([#1606](https://github.com/clevercanary/hca-atlas-tracker/issues/1606)) ([9039541](https://github.com/clevercanary/hca-atlas-tracker/commit/90395417e36383d51f1bdbc70c939db5dd8741c4))
* install the data dictionary from the `hca-metadata-schema` npm package ([#1647](https://github.com/clevercanary/hca-atlas-tracker/issues/1647)) ([74e1fd4](https://github.com/clevercanary/hca-atlas-tracker/commit/74e1fd44fdf110d8458bef79a116caa9ea552a21))
* keep the selection toolbar on screen on atlas and integrated-object table tabs ([#1625](https://github.com/clevercanary/hca-atlas-tracker/issues/1625)) ([#1626](https://github.com/clevercanary/hca-atlas-tracker/issues/1626)) ([30d584b](https://github.com/clevercanary/hca-atlas-tracker/commit/30d584b9ff82716534b18638700dd0dbbe7301e1))
* let api tokens set an integrated object's source datasets with a full-set put ([#1599](https://github.com/clevercanary/hca-atlas-tracker/issues/1599)) ([#1605](https://github.com/clevercanary/hca-atlas-tracker/issues/1605)) ([efdca89](https://github.com/clevercanary/hca-atlas-tracker/commit/efdca89b8b7eabb34253c895426afb5e2bc857fb))
* let API tokens start "Validate all files" with POST /api/validate-files ([#1636](https://github.com/clevercanary/hca-atlas-tracker/issues/1636)) ([#1639](https://github.com/clevercanary/hca-atlas-tracker/issues/1639)) ([f291940](https://github.com/clevercanary/hca-atlas-tracker/commit/f291940bba75780ae12bbdef2fd8d09f92061c69))
* linked source datasets: show the row hover for all users, not only editors ([#1608](https://github.com/clevercanary/hca-atlas-tracker/issues/1608)) ([#1609](https://github.com/clevercanary/hca-atlas-tracker/issues/1609)) ([539799f](https://github.com/clevercanary/hca-atlas-tracker/commit/539799f2cec7be92458b6fc06776c22bc8fc188e))
* make bulk set-style writes ignore items already in the requested state ([#1598](https://github.com/clevercanary/hca-atlas-tracker/issues/1598)) ([#1619](https://github.com/clevercanary/hca-atlas-tracker/issues/1619)) ([9debac1](https://github.com/clevercanary/hca-atlas-tracker/commit/9debac14ea64094065ae6f09edfb4e76f6860332))
* move the floating support button's feedback link into the help & documentation menu ([#1627](https://github.com/clevercanary/hca-atlas-tracker/issues/1627)) ([#1628](https://github.com/clevercanary/hca-atlas-tracker/issues/1628)) ([41049a0](https://github.com/clevercanary/hca-atlas-tracker/commit/41049a00855e12848b552ebb0d768571aa44ef45))
* restrict the team page, its header link and the users api to content admins ([#1612](https://github.com/clevercanary/hca-atlas-tracker/issues/1612)) ([#1618](https://github.com/clevercanary/hca-atlas-tracker/issues/1618)) ([a54b35a](https://github.com/clevercanary/hca-atlas-tracker/commit/a54b35a83afcae2635e16d84ffdfb5ca241dc86f))
* scope heatmap fields to the atlas's bionetwork ([#1653](https://github.com/clevercanary/hca-atlas-tracker/issues/1653)) ([c1433c5](https://github.com/clevercanary/hca-atlas-tracker/commit/c1433c571235772595cdc0c8470feb1b249f7221))
* show `dataset.title` as not required on the heatmap, from `entrySheetRequired` ([#1657](https://github.com/clevercanary/hca-atlas-tracker/issues/1657)) ([39b6e21](https://github.com/clevercanary/hca-atlas-tracker/commit/39b6e216bb260ac3ec013408f367b528f8bcdb8a)), closes [#1651](https://github.com/clevercanary/hca-atlas-tracker/issues/1651)
* unlinking a source dataset gives no feedback: show a toast when the unlink completes ([#1602](https://github.com/clevercanary/hca-atlas-tracker/issues/1602)) ([#1610](https://github.com/clevercanary/hca-atlas-tracker/issues/1610)) ([7f76131](https://github.com/clevercanary/hca-atlas-tracker/commit/7f76131d8b435aa8f7062c5c714f1bba97ec11c5))
* upgrade findable-ui to 58.0.0 (in-flow header, scrolling index page) ([#1623](https://github.com/clevercanary/hca-atlas-tracker/issues/1623)) ([#1624](https://github.com/clevercanary/hca-atlas-tracker/issues/1624)) ([ffc2026](https://github.com/clevercanary/hca-atlas-tracker/commit/ffc2026cb0ac91fff35d146512b8b53bed463353))


### Bug Fixes

* download dialog passes an empty href while the presigned url loads ([#1588](https://github.com/clevercanary/hca-atlas-tracker/issues/1588)) ([#1597](https://github.com/clevercanary/hca-atlas-tracker/issues/1597)) ([a40aa48](https://github.com/clevercanary/hca-atlas-tracker/commit/a40aa4871769fdebb6a478d42f42eb5d72ec3da1))
* make the pre-commit hook name the install command when gitleaks is missing ([617e593](https://github.com/clevercanary/hca-atlas-tracker/commit/617e5930bfe6ae0b54616494b273384fdd356572)), closes [#1783](https://github.com/clevercanary/hca-atlas-tracker/issues/1783)
* migrate hat timestamps to timestamptz ([#1558](https://github.com/clevercanary/hca-atlas-tracker/issues/1558)) ([#1642](https://github.com/clevercanary/hca-atlas-tracker/issues/1642)) ([050e808](https://github.com/clevercanary/hca-atlas-tracker/commit/050e808418ddd1207478e6c677a4fbf54597ea46))
* publish can be re-sent against stale cache after succeeding ([#1551](https://github.com/clevercanary/hca-atlas-tracker/issues/1551)) ([#1594](https://github.com/clevercanary/hca-atlas-tracker/issues/1594)) ([7b54849](https://github.com/clevercanary/hca-atlas-tracker/commit/7b54849ad0b338bcc592c44574ac5e9029148c97))
* simplify session-end recovery and widen the session refresh margin ([#1596](https://github.com/clevercanary/hca-atlas-tracker/issues/1596)) ([#1620](https://github.com/clevercanary/hca-atlas-tracker/issues/1620)) ([b0bc530](https://github.com/clevercanary/hca-atlas-tracker/commit/b0bc5301346d5a4a1d1f789dec48da1747065d2d))
* tighten timestamp validation on tool-report started_at / finished_at ([#1309](https://github.com/clevercanary/hca-atlas-tracker/issues/1309)) ([#1635](https://github.com/clevercanary/hca-atlas-tracker/issues/1635)) ([ee72c01](https://github.com/clevercanary/hca-atlas-tracker/commit/ee72c01dca9066c059ced3b4273340d8b720c612))


### Chores

* ban functions in `constants.ts` files, which coverage leaves out, with an ESLint rule ([#1667](https://github.com/clevercanary/hca-atlas-tracker/issues/1667)) ([#1673](https://github.com/clevercanary/hca-atlas-tracker/issues/1673)) ([9028cbb](https://github.com/clevercanary/hca-atlas-tracker/commit/9028cbba5c168db7df2ab432b6eeee2241e307fa))
* fix the npm audit advisories, the node version and two weak checks ([#1776](https://github.com/clevercanary/hca-atlas-tracker/issues/1776)) ([#1777](https://github.com/clevercanary/hca-atlas-tracker/issues/1777)) ([a0111ca](https://github.com/clevercanary/hca-atlas-tracker/commit/a0111ca652ab10d919bce147eff6ae3b68220695))
* lint test code with type information so sonarjs sees `expect*` helpers ([#1774](https://github.com/clevercanary/hca-atlas-tracker/issues/1774)) ([#1782](https://github.com/clevercanary/hca-atlas-tracker/issues/1782)) ([619ee28](https://github.com/clevercanary/hca-atlas-tracker/commit/619ee28cff1ddb4962aba9833b394305b0db6940))
* make the pre-commit hook name the install command when gitleaks is missing ([#1784](https://github.com/clevercanary/hca-atlas-tracker/issues/1784)) ([617e593](https://github.com/clevercanary/hca-atlas-tracker/commit/617e5930bfe6ae0b54616494b273384fdd356572))
* move every `minimatch` copy to 11 to clear GHSA-g3hv-75wg-m249 ([#1682](https://github.com/clevercanary/hca-atlas-tracker/issues/1682)) ([#1773](https://github.com/clevercanary/hca-atlas-tracker/issues/1773)) ([f166ec8](https://github.com/clevercanary/hca-atlas-tracker/commit/f166ec8bbd75cb70423dc3eaa585813b9a71e940))
* remove retired cellxgene info python scripts ([#1679](https://github.com/clevercanary/hca-atlas-tracker/issues/1679)) ([#1781](https://github.com/clevercanary/hca-atlas-tracker/issues/1781)) ([3867d70](https://github.com/clevercanary/hca-atlas-tracker/commit/3867d70484ae8c34d812aa1b1fc3eaa5bb6a248e))
* remove the unused `awb` script and its Dependabot `pip` entry ([#1799](https://github.com/clevercanary/hca-atlas-tracker/issues/1799)) ([9f2d827](https://github.com/clevercanary/hca-atlas-tracker/commit/9f2d8279327e9daca9f40c38336517fa3ce79b77))
* scan staged changes with gitleaks in the pre-commit hook ([#1662](https://github.com/clevercanary/hca-atlas-tracker/issues/1662)) ([b1cc47f](https://github.com/clevercanary/hca-atlas-tracker/commit/b1cc47f49c75f28b08bcbf1e36a061ad9b08f65e))
* upgrade findable-ui to 60.0.0 and next.js to 16.4.5 with non-forced npm audit fixes ([#1629](https://github.com/clevercanary/hca-atlas-tracker/issues/1629)) ([#1630](https://github.com/clevercanary/hca-atlas-tracker/issues/1630)) ([f6314d8](https://github.com/clevercanary/hca-atlas-tracker/commit/f6314d816244b773431aafd4de4733d30b9bf1e5))
* upgrade findable-ui to 63.0.0 and move buttons to its `outlined` `secondary` button ([#1645](https://github.com/clevercanary/hca-atlas-tracker/issues/1645)) ([#1668](https://github.com/clevercanary/hca-atlas-tracker/issues/1668)) ([3d3db41](https://github.com/clevercanary/hca-atlas-tracker/commit/3d3db411aa6c8a554855cc7322a8ee2bdcf98c1d))
* upgrade findable-ui to v64 ([#1775](https://github.com/clevercanary/hca-atlas-tracker/issues/1775)) ([#1796](https://github.com/clevercanary/hca-atlas-tracker/issues/1796)) ([cedf466](https://github.com/clevercanary/hca-atlas-tracker/commit/cedf4666045729cca01996ba0fe220b3bd539391))
* upgrade next.js and its packages to a release with the security fix ([#1616](https://github.com/clevercanary/hca-atlas-tracker/issues/1616)) ([#1621](https://github.com/clevercanary/hca-atlas-tracker/issues/1621)) ([06ce0ec](https://github.com/clevercanary/hca-atlas-tracker/commit/06ce0ecba16224feb4b5f8d92d283a68507ae038))


### Code Refactoring

* map saved tasks with `taskInputMapper` instead of findable-ui's `useEntityService` ([#1641](https://github.com/clevercanary/hca-atlas-tracker/issues/1641)) ([#1669](https://github.com/clevercanary/hca-atlas-tracker/issues/1669)) ([50a7dca](https://github.com/clevercanary/hca-atlas-tracker/commit/50a7dca99fc39f38efe4e7ee5aaa7217618f413a))
* move the functions out of three `constants.ts` files, which coverage leaves out ([#1665](https://github.com/clevercanary/hca-atlas-tracker/issues/1665)) ([#1666](https://github.com/clevercanary/hca-atlas-tracker/issues/1666)) ([d9c6175](https://github.com/clevercanary/hca-atlas-tracker/commit/d9c6175a2ef2caf146568cc20c9c2b238ee03e1e))
* replace findable button wrappers with mui button ([#1595](https://github.com/clevercanary/hca-atlas-tracker/issues/1595)) ([#1600](https://github.com/clevercanary/hca-atlas-tracker/issues/1600)) ([cb8ab1f](https://github.com/clevercanary/hca-atlas-tracker/commit/cb8ab1fbb6f63bcad4ebf784c2fe447aa0a240fa))


### Tests

* findable-ui's dialogtitle close button has no accessible name ([#1578](https://github.com/clevercanary/hca-atlas-tracker/issues/1578)) ([#1591](https://github.com/clevercanary/hca-atlas-tracker/issues/1591)) ([6810347](https://github.com/clevercanary/hca-atlas-tracker/commit/6810347513d5302e4f249e31466b561aaeb3b79e))


### Continuous Integration

* analyze pull requests from forks with a CodeQL workflow ([#1674](https://github.com/clevercanary/hca-atlas-tracker/issues/1674)) ([87d7dd3](https://github.com/clevercanary/hca-atlas-tracker/commit/87d7dd3d9fcc6bbe22f69be923754ead8c8075ea))
* cover every ecosystem in Dependabot version updates, monthly with a cooldown ([#1684](https://github.com/clevercanary/hca-atlas-tracker/issues/1684)) ([6749565](https://github.com/clevercanary/hca-atlas-tracker/commit/67495654622dbf8cfa1b9f749c71f0627006fa99)), closes [#1683](https://github.com/clevercanary/hca-atlas-tracker/issues/1683)
* measure test coverage on every pull request, with a floor and a changed-lines gate ([#1664](https://github.com/clevercanary/hca-atlas-tracker/issues/1664)) ([d1fbbb1](https://github.com/clevercanary/hca-atlas-tracker/commit/d1fbbb1a1d6d4b3e31744af2cbea268c0c455783))
* remove the default assignee from the Dependabot config ([#1772](https://github.com/clevercanary/hca-atlas-tracker/issues/1772)) ([bd53a21](https://github.com/clevercanary/hca-atlas-tracker/commit/bd53a21d9a47f983f456c3cb5604ea8536432e79)), closes [#1770](https://github.com/clevercanary/hca-atlas-tracker/issues/1770)
* run a dependency review on every pull request ([#1677](https://github.com/clevercanary/hca-atlas-tracker/issues/1677)) ([9ba4668](https://github.com/clevercanary/hca-atlas-tracker/commit/9ba466819164253f18b4453157ed5f58c85755cb)), closes [#1671](https://github.com/clevercanary/hca-atlas-tracker/issues/1671)
* run a gitleaks scan on every pull request ([#1678](https://github.com/clevercanary/hca-atlas-tracker/issues/1678)) ([30eb4fe](https://github.com/clevercanary/hca-atlas-tracker/commit/30eb4feabbdf4342432aea29b62a053b1d9cc017)), closes [#1672](https://github.com/clevercanary/hca-atlas-tracker/issues/1672)
* stop the uv Dependabot entry reading awb's requirements.txt ([#1759](https://github.com/clevercanary/hca-atlas-tracker/issues/1759)) ([7d1e3b5](https://github.com/clevercanary/hca-atlas-tracker/commit/7d1e3b542e52e3b14635f55b5c92cd6c13db68aa)), closes [#1683](https://github.com/clevercanary/hca-atlas-tracker/issues/1683)

## [1.83.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.82.0...v1.83.0) (2026-10-09)


### Features

* read-only API tokens for scripts and agents ([#1583](https://github.com/clevercanary/hca-atlas-tracker/issues/1583)) ([#1584](https://github.com/clevercanary/hca-atlas-tracker/issues/1584)) ([5b129e5](https://github.com/clevercanary/hca-atlas-tracker/commit/5b129e59353dbac05efe4b8ec9b278885b5394ef))


### Chores

* upgrade findable-ui to v57 ([#1587](https://github.com/clevercanary/hca-atlas-tracker/issues/1587)) ([#1589](https://github.com/clevercanary/hca-atlas-tracker/issues/1589)) ([92a29a5](https://github.com/clevercanary/hca-atlas-tracker/commit/92a29a5159e67b587f77b4ea28562af5c7894039))

## [1.82.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.81.0...v1.82.0) (2026-09-24)


### Features

* expose atlas-level CAP and CELLxGENE collection links on /api/published-atlases ([#1546](https://github.com/clevercanary/hca-atlas-tracker/issues/1546)) ([#1547](https://github.com/clevercanary/hca-atlas-tracker/issues/1547)) ([62a420a](https://github.com/clevercanary/hca-atlas-tracker/commit/62a420ac0a0907e3cdce4a0be50cfbd08291dcd4))


### Bug Fixes

* guard session_end_url against drifting from the config-derived session callback url ([#1557](https://github.com/clevercanary/hca-atlas-tracker/issues/1557)) ([#1561](https://github.com/clevercanary/hca-atlas-tracker/issues/1561)) ([74586d9](https://github.com/clevercanary/hca-atlas-tracker/commit/74586d9841fd25731b4cf9a764e1155979632a39))
* leave the protected page when the session ends, and show the inactivity banner ([#1544](https://github.com/clevercanary/hca-atlas-tracker/issues/1544)) ([#1548](https://github.com/clevercanary/hca-atlas-tracker/issues/1548)) ([8d844ee](https://github.com/clevercanary/hca-atlas-tracker/commit/8d844ee8045efdc1c46d70038128cf4ed68f37e0))
* put the error toast inside the dialog's focus trap and keep it announced ([#1563](https://github.com/clevercanary/hca-atlas-tracker/issues/1563)) ([#1567](https://github.com/clevercanary/hca-atlas-tracker/issues/1567)) ([38b24ae](https://github.com/clevercanary/hca-atlas-tracker/commit/38b24ae72cdfa5e7ea26fb821444b85bd16ec4bf))
* report a 201 with an unparseable body as a failure, not a silent success ([#1550](https://github.com/clevercanary/hca-atlas-tracker/issues/1550)) ([#1580](https://github.com/clevercanary/hca-atlas-tracker/issues/1580)) ([a85a1b6](https://github.com/clevercanary/hca-atlas-tracker/commit/a85a1b697d8c25ab134cb6df670c3fc804b89a16))
* seed the layout dimensions so the header offset ships with the server-rendered html ([#1543](https://github.com/clevercanary/hca-atlas-tracker/issues/1543)) ([#1549](https://github.com/clevercanary/hca-atlas-tracker/issues/1549)) ([79d8818](https://github.com/clevercanary/hca-atlas-tracker/commit/79d88186d443b8fb3a32bce5cc756734e8a546e6))
* surface archive/unarchive errors — useeditfilearchived's thrown error is never caught ([#1540](https://github.com/clevercanary/hca-atlas-tracker/issues/1540)) ([#1542](https://github.com/clevercanary/hca-atlas-tracker/issues/1542)) ([a7f7f89](https://github.com/clevercanary/hca-atlas-tracker/commit/a7f7f891334405a7ea1ff877a1353c53c7e9eed8))
* surface delete errors — ondelete is fire-and-forget, so a failed delete fails silently ([#1520](https://github.com/clevercanary/hca-atlas-tracker/issues/1520)) ([#1539](https://github.com/clevercanary/hca-atlas-tracker/issues/1539)) ([9bad0cc](https://github.com/clevercanary/hca-atlas-tracker/commit/9bad0ccb23ab2491a373a7cebff32b29b10b352e))


### Documentation

* scope the "fails the build" claim to required additions; name ([79d8818](https://github.com/clevercanary/hca-atlas-tracker/commit/79d88186d443b8fb3a32bce5cc756734e8a546e6))


### Code Refactoring

* make pending-until-refetch declarative so a forgotten return can't race ([#1553](https://github.com/clevercanary/hca-atlas-tracker/issues/1553)) ([#1579](https://github.com/clevercanary/hca-atlas-tracker/issues/1579)) ([aabb559](https://github.com/clevercanary/hca-atlas-tracker/commit/aabb559225ba8b5d85f9f0374afa81c5a266ca28))
* stack error snackbars so a second error can't hide an unread first one ([#1569](https://github.com/clevercanary/hca-atlas-tracker/issues/1569)) ([#1572](https://github.com/clevercanary/hca-atlas-tracker/issues/1572)) ([0c80583](https://github.com/clevercanary/hca-atlas-tracker/commit/0c805831eb88b23cc53ea867c489768ad279a73a))


### Performance Improvements

* stop the archive button awaiting the atlas refetch it doesn't depend on ([#1554](https://github.com/clevercanary/hca-atlas-tracker/issues/1554)) ([#1577](https://github.com/clevercanary/hca-atlas-tracker/issues/1577)) ([f7d72ce](https://github.com/clevercanary/hca-atlas-tracker/commit/f7d72ceb60ff3a3460f0f6a545c6d6aaf379af9f))


### Tests

* pin the landing header's kept and dropped fields ([#1556](https://github.com/clevercanary/hca-atlas-tracker/issues/1556)) ([#1574](https://github.com/clevercanary/hca-atlas-tracker/issues/1574)) ([7edd095](https://github.com/clevercanary/hca-atlas-tracker/commit/7edd09522fce4df5fbdc3b097fcf8e158d4a6ca5))
* share the snackbar test scaffolding and finish the createMockResponse consolidation ([#1555](https://github.com/clevercanary/hca-atlas-tracker/issues/1555)) ([#1565](https://github.com/clevercanary/hca-atlas-tracker/issues/1565)) ([ff2424d](https://github.com/clevercanary/hca-atlas-tracker/commit/ff2424d7cb9e4ad5094524a076f69ced3656822c))

## [1.81.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.80.1...v1.81.0) (2026-08-11)


### Features

* add "uploaded at" column to the global source datasets and integrated objects lists ([#1536](https://github.com/clevercanary/hca-atlas-tracker/issues/1536)) ([#1537](https://github.com/clevercanary/hca-atlas-tracker/issues/1537)) ([7ddd9e1](https://github.com/clevercanary/hca-atlas-tracker/commit/7ddd9e1f7af8b22423ce9499e4373ea53192424a))

## [1.80.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.80.0...v1.80.1) (2026-08-10)


### Bug Fixes

* copy tsconfig.json into runner image so the migrate entrypoint can resolve @/ imports ([103e26d](https://github.com/clevercanary/hca-atlas-tracker/commit/103e26da1ae25e31fd374a89ebaac8e09915acd6)), closes [#1530](https://github.com/clevercanary/hca-atlas-tracker/issues/1530)
* copy tsconfig.json into runner image so the migrate entrypoint can resolve @/ imports ([#1530](https://github.com/clevercanary/hca-atlas-tracker/issues/1530)) ([#1531](https://github.com/clevercanary/hca-atlas-tracker/issues/1531)) ([103e26d](https://github.com/clevercanary/hca-atlas-tracker/commit/103e26da1ae25e31fd374a89ebaac8e09915acd6))

## [1.80.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.79.0...v1.80.0) (2026-08-09)


### Features

* drop unused files source study id column ([#1486](https://github.com/clevercanary/hca-atlas-tracker/issues/1486)) ([#1513](https://github.com/clevercanary/hca-atlas-tracker/issues/1513)) ([19b7fce](https://github.com/clevercanary/hca-atlas-tracker/commit/19b7fce46761e0642d0824aaf89f03f92f5c9bd7))
* memoize user info per-request ([#1516](https://github.com/clevercanary/hca-atlas-tracker/issues/1516)) ([#1517](https://github.com/clevercanary/hca-atlas-tracker/issues/1517)) ([d8f0eab](https://github.com/clevercanary/hca-atlas-tracker/commit/d8f0eab3574d6cbd4d550ea723cd81b9661b3752))
* retail detail shape from source dataset patch api and use on frontend ([#1523](https://github.com/clevercanary/hca-atlas-tracker/issues/1523)) ([#1526](https://github.com/clevercanary/hca-atlas-tracker/issues/1526)) ([ac85991](https://github.com/clevercanary/hca-atlas-tracker/commit/ac859919dd577d7ffad7fb7c9b760bceafca80e5))


### Bug Fixes

* await `endPgPool` in tests and db scripts ([#1319](https://github.com/clevercanary/hca-atlas-tracker/issues/1319)) ([#1512](https://github.com/clevercanary/hca-atlas-tracker/issues/1512)) ([8f7a3a6](https://github.com/clevercanary/hca-atlas-tracker/commit/8f7a3a646224ecf1c26794f7cc01ecba86e2386b))
* gate presigned-url download button on !isfetching to avoid a stale url on dialog reopen ([#1501](https://github.com/clevercanary/hca-atlas-tracker/issues/1501)) ([#1519](https://github.com/clevercanary/hca-atlas-tracker/issues/1519)) ([c7cd707](https://github.com/clevercanary/hca-atlas-tracker/commit/c7cd707371209acdd5760714f356a74b4d17736f))
* repair main lint break from [#1513](https://github.com/clevercanary/hca-atlas-tracker/issues/1513)/[#1514](https://github.com/clevercanary/hca-atlas-tracker/issues/1514) collision; add VS Code type-only auto-import setting ([#1518](https://github.com/clevercanary/hca-atlas-tracker/issues/1518)) ([45767f6](https://github.com/clevercanary/hca-atlas-tracker/commit/45767f62011506396dba02835268d1b9348d1c2c))


### Chores

* drop @observablehq/plot dependency ([#1470](https://github.com/clevercanary/hca-atlas-tracker/issues/1470)) ([#1509](https://github.com/clevercanary/hca-atlas-tracker/issues/1509)) ([548e828](https://github.com/clevercanary/hca-atlas-tracker/commit/548e828de831904028aa06f0ea7f474a33867cc6))
* drop tsconfig baseurl so bare repo-root imports fail to resolve ([#1511](https://github.com/clevercanary/hca-atlas-tracker/issues/1511)) ([#1524](https://github.com/clevercanary/hca-atlas-tracker/issues/1524)) ([3061fda](https://github.com/clevercanary/hca-atlas-tracker/commit/3061fda9f1783142fee755649516e47ba4caac2d))
* enforce @/ alias import convention — ban all ../ relative imports ([#1507](https://github.com/clevercanary/hca-atlas-tracker/issues/1507)) ([#1510](https://github.com/clevercanary/hca-atlas-tracker/issues/1510)) ([2990355](https://github.com/clevercanary/hca-atlas-tracker/commit/29903559e6cec463d6427c669f46cea63cc74112))
* enforce type-only imports via @typescript-eslint/consistent-type-imports ([#1506](https://github.com/clevercanary/hca-atlas-tracker/issues/1506)) ([#1514](https://github.com/clevercanary/hca-atlas-tracker/issues/1514)) ([515932e](https://github.com/clevercanary/hca-atlas-tracker/commit/515932e988e852b050e63fc54c46f765450ca0e9))


### Code Refactoring

* adopt tanstack query ([#1472](https://github.com/clevercanary/hca-atlas-tracker/issues/1472)) ([#1498](https://github.com/clevercanary/hca-atlas-tracker/issues/1498)) ([5e3be7d](https://github.com/clevercanary/hca-atlas-tracker/commit/5e3be7d260664254a0d77fa7a32c2586f92d556f))
* drop useform's local data mirror; edit forms setquerydata the response on save ([#1502](https://github.com/clevercanary/hca-atlas-tracker/issues/1502)) ([#1522](https://github.com/clevercanary/hca-atlas-tracker/issues/1522)) ([256f95f](https://github.com/clevercanary/hca-atlas-tracker/commit/256f95f116480112de37f8b03eda213beb0debb3))
* dry usedeletesourcestudy onto usedeletedata and drop the deleted detail from cache ([#1503](https://github.com/clevercanary/hca-atlas-tracker/issues/1503)) ([#1521](https://github.com/clevercanary/hca-atlas-tracker/issues/1521)) ([1da88ef](https://github.com/clevercanary/hca-atlas-tracker/commit/1da88ef62d55385ad0aea6cead868938b58782e1))
* fix regex linting errors ([#1361](https://github.com/clevercanary/hca-atlas-tracker/issues/1361), [#1382](https://github.com/clevercanary/hca-atlas-tracker/issues/1382)) ([#1527](https://github.com/clevercanary/hca-atlas-tracker/issues/1527)) ([087204b](https://github.com/clevercanary/hca-atlas-tracker/commit/087204bbac4a1393d2c6b96b92cbfa2951217d18))
* use inferred types and validation for saved cellxgene info rather than assertion ([#1389](https://github.com/clevercanary/hca-atlas-tracker/issues/1389)) ([#1528](https://github.com/clevercanary/hca-atlas-tracker/issues/1528)) ([f44da5d](https://github.com/clevercanary/hca-atlas-tracker/commit/f44da5d5deb7b5c8bab4bb9a7011207cc1e0e2d4))

## [1.79.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.78.0...v1.79.0) (2026-07-31)


### Features

* add various potentially-useful indexes to database and update queries to benefit ([#1458](https://github.com/clevercanary/hca-atlas-tracker/issues/1458)) ([#1487](https://github.com/clevercanary/hca-atlas-tracker/issues/1487)) ([ab9bc54](https://github.com/clevercanary/hca-atlas-tracker/commit/ab9bc547e69753d8201c200003d6ecfa6f2de14e))


### Chores

* upgrade findable-ui to v56.0.0 ([#1504](https://github.com/clevercanary/hca-atlas-tracker/issues/1504)) ([#1505](https://github.com/clevercanary/hca-atlas-tracker/issues/1505)) ([f6978bd](https://github.com/clevercanary/hca-atlas-tracker/commit/f6978bd8820c0c59a4276e40d7c7f30e92c9ba02))


### Code Refactoring

* adopt @/ import path alias and migrate deep relative imports ([#1495](https://github.com/clevercanary/hca-atlas-tracker/issues/1495)) ([#1497](https://github.com/clevercanary/hca-atlas-tracker/issues/1497)) ([e31d024](https://github.com/clevercanary/hca-atlas-tracker/commit/e31d024276933ba7bbc3bdc3db89ad82f9b95162))
* use minimal joins between metadata entities and atlases ([#1490](https://github.com/clevercanary/hca-atlas-tracker/issues/1490)) ([#1500](https://github.com/clevercanary/hca-atlas-tracker/issues/1500)) ([e5484d6](https://github.com/clevercanary/hca-atlas-tracker/commit/e5484d60489dfd74245259a24a50d3229dbd7eff))


### Performance Improvements

* enable next.js image optimization — images ship raw with unoptimized: true ([#1480](https://github.com/clevercanary/hca-atlas-tracker/issues/1480)) ([#1485](https://github.com/clevercanary/hca-atlas-tracker/issues/1485)) ([b9cf130](https://github.com/clevercanary/hca-atlas-tracker/commit/b9cf130109b14bf9116932a85981053719abe74c))
* virtualize large detail tables ([#1473](https://github.com/clevercanary/hca-atlas-tracker/issues/1473)) ([#1488](https://github.com/clevercanary/hca-atlas-tracker/issues/1488)) ([c0c0bb1](https://github.com/clevercanary/hca-atlas-tracker/commit/c0c0bb182099960516bb0f30a44584c1bca9a7dd))


### Continuous Integration

* run dev deploy after release-please to fix version race ([#1476](https://github.com/clevercanary/hca-atlas-tracker/issues/1476)) ([55aaef7](https://github.com/clevercanary/hca-atlas-tracker/commit/55aaef7fde7fd871a6d9c9e113dab8d87758a696))

## [1.78.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.77.0...v1.78.0) (2026-07-23)


### Features

* restrict randomness in test data generators to two utility functions ([#1385](https://github.com/clevercanary/hca-atlas-tracker/issues/1385), [#1386](https://github.com/clevercanary/hca-atlas-tracker/issues/1386)) ([#1446](https://github.com/clevercanary/hca-atlas-tracker/issues/1446)) ([ea15c1a](https://github.com/clevercanary/hca-atlas-tracker/commit/ea15c1a11db86685b9d11698771da3326a67d235))
* role-based route authorization via nextauth jwt (drop accessdeniedprompt) ([#1356](https://github.com/clevercanary/hca-atlas-tracker/issues/1356)) ([#1438](https://github.com/clevercanary/hca-atlas-tracker/issues/1438)) ([114366b](https://github.com/clevercanary/hca-atlas-tracker/commit/114366b0fb4e271b33ae6e780970525ad91a1707))


### Bug Fixes

* first-time login on a deep link can 403 because page data-fetch races auto-registration ([#1456](https://github.com/clevercanary/hca-atlas-tracker/issues/1456)) ([#1461](https://github.com/clevercanary/hca-atlas-tracker/issues/1461)) ([2c7c39a](https://github.com/clevercanary/hca-atlas-tracker/commit/2c7c39a5277f15dae7d1cdc46f3f44cf50b47368))
* white-&gt;blue flash on first paint of login/landing page ([#1457](https://github.com/clevercanary/hca-atlas-tracker/issues/1457)) ([#1462](https://github.com/clevercanary/hca-atlas-tracker/issues/1462)) ([726b625](https://github.com/clevercanary/hca-atlas-tracker/commit/726b6257c9f80492e8429c656df9e5b4dbba05b3))


### Documentation

* add note about generating next types for typechecking ([#1468](https://github.com/clevercanary/hca-atlas-tracker/issues/1468)) ([#1469](https://github.com/clevercanary/hca-atlas-tracker/issues/1469)) ([fe25132](https://github.com/clevercanary/hca-atlas-tracker/commit/fe251325d2a4f116031d98859c1f3bd5f33faf53))


### Code Refactoring

* resolve `sonarjs/no-nested-assignment` errors ([#1448](https://github.com/clevercanary/hca-atlas-tracker/issues/1448)) ([#1450](https://github.com/clevercanary/hca-atlas-tracker/issues/1450)) ([5ef3eaf](https://github.com/clevercanary/hca-atlas-tracker/commit/5ef3eaf2d159f2d5652950b73c2cedcc07519f06))
* resolve `sonarjs/no-nested-conditional` errors ([#1447](https://github.com/clevercanary/hca-atlas-tracker/issues/1447)) ([#1449](https://github.com/clevercanary/hca-atlas-tracker/issues/1449)) ([41b7fa0](https://github.com/clevercanary/hca-atlas-tracker/commit/41b7fa017509cfb33564192058b51dd60a344901))


### Continuous Integration

* generate next types before doing typechecking but exclude dev types ([#1459](https://github.com/clevercanary/hca-atlas-tracker/issues/1459)) ([#1467](https://github.com/clevercanary/hca-atlas-tracker/issues/1467)) ([17c2cad](https://github.com/clevercanary/hca-atlas-tracker/commit/17c2cad15f2a3b2ac05168ccd36ac6fb5e91633a))
* pin github actions by commit sha at current versions ([#1453](https://github.com/clevercanary/hca-atlas-tracker/issues/1453)) ([76d298a](https://github.com/clevercanary/hca-atlas-tracker/commit/76d298a4697a6e1cf5f39c32c890fea88be23fd5))
* pin github actions by commit sha at current versions ([#1455](https://github.com/clevercanary/hca-atlas-tracker/issues/1455)) ([76d298a](https://github.com/clevercanary/hca-atlas-tracker/commit/76d298a4697a6e1cf5f39c32c890fea88be23fd5))
* run unit tests in ci ([#1463](https://github.com/clevercanary/hca-atlas-tracker/issues/1463)) ([#1465](https://github.com/clevercanary/hca-atlas-tracker/issues/1465)) ([3c979d5](https://github.com/clevercanary/hca-atlas-tracker/commit/3c979d58d3eb01dd72fabbf6984eb66391892e91))
* upgrade release-please-action from v4 to v5 ([#1451](https://github.com/clevercanary/hca-atlas-tracker/issues/1451)) ([6ff1f10](https://github.com/clevercanary/hca-atlas-tracker/commit/6ff1f10de597a42e47505a336ebccf799ed18e06))
* upgrade release-please-action from v4 to v5 ([#1452](https://github.com/clevercanary/hca-atlas-tracker/issues/1452)) ([6ff1f10](https://github.com/clevercanary/hca-atlas-tracker/commit/6ff1f10de597a42e47505a336ebccf799ed18e06))

## [1.77.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.76.0...v1.77.0) (2026-07-02)


### Features

* add styled 404 and 500 error pages ([#1404](https://github.com/clevercanary/hca-atlas-tracker/issues/1404)) ([#1422](https://github.com/clevercanary/hca-atlas-tracker/issues/1422)) ([ea1599d](https://github.com/clevercanary/hca-atlas-tracker/commit/ea1599d9c0312fb9effa62ae90efb5f02595ca4e))
* bump findable-ui to 55.0.0 for login mobile ux ([#1437](https://github.com/clevercanary/hca-atlas-tracker/issues/1437)) ([#1443](https://github.com/clevercanary/hca-atlas-tracker/issues/1443)) ([6337475](https://github.com/clevercanary/hca-atlas-tracker/commit/6337475d0af5cc9579cf0aa3fd308d0ae37872ed))
* prevent migration-down from running in deployed environments ([#1053](https://github.com/clevercanary/hca-atlas-tracker/issues/1053)) ([#1419](https://github.com/clevercanary/hca-atlas-tracker/issues/1419)) ([57f3560](https://github.com/clevercanary/hca-atlas-tracker/commit/57f35602f7087ff720f37875937cf398a2227cf0))
* remove unused component atlas source dataset detail api ([#1351](https://github.com/clevercanary/hca-atlas-tracker/issues/1351)) ([#1414](https://github.com/clevercanary/hca-atlas-tracker/issues/1414)) ([0696a92](https://github.com/clevercanary/hca-atlas-tracker/commit/0696a923ea863838a112a76bfa9c78afce77564e))
* update validation results generator to draw from data dictionary and support pinning probabilities ([#1394](https://github.com/clevercanary/hca-atlas-tracker/issues/1394)) ([#1410](https://github.com/clevercanary/hca-atlas-tracker/issues/1410)) ([8371c70](https://github.com/clevercanary/hca-atlas-tracker/commit/8371c708496d6f23d85e010bd8570fdb733d71ad))


### Bug Fixes

* no-clear-text-protocols in backbutton utils ([#1371](https://github.com/clevercanary/hca-atlas-tracker/issues/1371)) ([#1432](https://github.com/clevercanary/hca-atlas-tracker/issues/1432)) ([89c5e78](https://github.com/clevercanary/hca-atlas-tracker/commit/89c5e7819fbdb5881890efa41fc83c439c3a947e))
* no-nested-assignment in viewsourcestudies ([#1364](https://github.com/clevercanary/hca-atlas-tracker/issues/1364)) ([#1429](https://github.com/clevercanary/hca-atlas-tracker/issues/1429)) ([552d31d](https://github.com/clevercanary/hca-atlas-tracker/commit/552d31d071076b79f7e1217ab77fad5d52ede3d9))
* no-nested-conditional in atlasmetadataentrysheetvalidationview alert ([#1384](https://github.com/clevercanary/hca-atlas-tracker/issues/1384)) ([#1435](https://github.com/clevercanary/hca-atlas-tracker/issues/1435)) ([391efa6](https://github.com/clevercanary/hca-atlas-tracker/commit/391efa608e9cc2804915e030100df8405017f231))
* no-nested-conditional in backend-utils ([#1362](https://github.com/clevercanary/hca-atlas-tracker/issues/1362)) ([#1427](https://github.com/clevercanary/hca-atlas-tracker/issues/1427)) ([07fb6a3](https://github.com/clevercanary/hca-atlas-tracker/commit/07fb6a3702927aabd3b1c824a7d9e30c7053f36b))
* no-nested-conditional in inputcontroller ([#1373](https://github.com/clevercanary/hca-atlas-tracker/issues/1373)) ([#1433](https://github.com/clevercanary/hca-atlas-tracker/issues/1433)) ([5fdfb59](https://github.com/clevercanary/hca-atlas-tracker/commit/5fdfb59a35ce95e038a7ad16f3a9b55526237624))
* react-hooks/refs anti-pattern in usebackpath hook ([#1370](https://github.com/clevercanary/hca-atlas-tracker/issues/1370)) ([#1423](https://github.com/clevercanary/hca-atlas-tracker/issues/1423)) ([49f92f5](https://github.com/clevercanary/hca-atlas-tracker/commit/49f92f5433ceb5f89e7811e68f92263dc4ac6760))
* react-hooks/set-state-in-effect in usefetchdata ([#1374](https://github.com/clevercanary/hca-atlas-tracker/issues/1374)) ([#1424](https://github.com/clevercanary/hca-atlas-tracker/issues/1424)) ([5eb15c9](https://github.com/clevercanary/hca-atlas-tracker/commit/5eb15c9aedc8579e9088a2379f21995f10e6a7cc))
* react-hooks/set-state-in-effect in useform ([#1376](https://github.com/clevercanary/hca-atlas-tracker/issues/1376)) ([#1426](https://github.com/clevercanary/hca-atlas-tracker/issues/1426)) ([b6d41af](https://github.com/clevercanary/hca-atlas-tracker/commit/b6d41af065604739f8e998ea96cd7ce488b0107a))
* redundant-type-aliases in summary entities ([#1365](https://github.com/clevercanary/hca-atlas-tracker/issues/1365)) ([#1430](https://github.com/clevercanary/hca-atlas-tracker/issues/1430)) ([d021670](https://github.com/clevercanary/hca-atlas-tracker/commit/d021670d7a389c4f73fb326aedcce639de4be4ee))
* redundant-type-aliases in viewmodelbuilders entities ([#1383](https://github.com/clevercanary/hca-atlas-tracker/issues/1383)) ([#1434](https://github.com/clevercanary/hca-atlas-tracker/issues/1434)) ([f0e6475](https://github.com/clevercanary/hca-atlas-tracker/commit/f0e6475752b55df5d073afe2e584ef984cae69ed))
* status page: indicator semantics cleanup (icons/colors driven by label, not value) ([#1440](https://github.com/clevercanary/hca-atlas-tracker/issues/1440)) ([#1441](https://github.com/clevercanary/hca-atlas-tracker/issues/1441)) ([712d337](https://github.com/clevercanary/hca-atlas-tracker/commit/712d3379e26a6cda1f91d8044935e1a4463ac414))
* status page: metric card progress bar is empty when valid count is 0 ([#1442](https://github.com/clevercanary/hca-atlas-tracker/issues/1442)) ([#1444](https://github.com/clevercanary/hca-atlas-tracker/issues/1444)) ([9843228](https://github.com/clevercanary/hca-atlas-tracker/commit/9843228981d17d493358c4363adc0e955079c095))


### Chores

* exclude `.next` from type checking ([#1412](https://github.com/clevercanary/hca-atlas-tracker/issues/1412)) ([#1413](https://github.com/clevercanary/hca-atlas-tracker/issues/1413)) ([96a9a31](https://github.com/clevercanary/hca-atlas-tracker/commit/96a9a31d5db9384ef7edac3530d54707d9b162b6))


### Documentation

* correct proxy.ts comment — deployed login loop was CDN cookie-stripping, not the secret ([#1402](https://github.com/clevercanary/hca-atlas-tracker/issues/1402)) ([#1403](https://github.com/clevercanary/hca-atlas-tracker/issues/1403)) ([113d3ae](https://github.com/clevercanary/hca-atlas-tracker/commit/113d3ae45f284f5aea79efde22a730f29b53cea7))
* justify redundant-type-aliases disable in updatearchived ([#1366](https://github.com/clevercanary/hca-atlas-tracker/issues/1366)) ([#1431](https://github.com/clevercanary/hca-atlas-tracker/issues/1431)) ([765b41b](https://github.com/clevercanary/hca-atlas-tracker/commit/765b41b0e5c1223236a07e4d1dd4ae354c6ab959))
* justify redundant-type-aliases disables in entities ([#1363](https://github.com/clevercanary/hca-atlas-tracker/issues/1363)) ([#1428](https://github.com/clevercanary/hca-atlas-tracker/issues/1428)) ([6bf0acc](https://github.com/clevercanary/hca-atlas-tracker/commit/6bf0acc000e32a2d566e5ff931cbc4132e2b9111))
* justify set-state-in-effect disable in usefetchsourcestudiessourcedatasets ([#1375](https://github.com/clevercanary/hca-atlas-tracker/issues/1375)) ([#1425](https://github.com/clevercanary/hca-atlas-tracker/issues/1425)) ([03eea3a](https://github.com/clevercanary/hca-atlas-tracker/commit/03eea3aae9ba3c5dfabe2f30b286ce69f835a98a))


### Code Refactoring

* adjust source dataset list query ([#1350](https://github.com/clevercanary/hca-atlas-tracker/issues/1350)) ([#1411](https://github.com/clevercanary/hca-atlas-tracker/issues/1411)) ([816110c](https://github.com/clevercanary/hca-atlas-tracker/commit/816110c573152786649e7a73d97bce6f1ea8d63b))
* throw error rather than sending response in query param handlers ([#1393](https://github.com/clevercanary/hca-atlas-tracker/issues/1393)) ([6570412](https://github.com/clevercanary/hca-atlas-tracker/commit/6570412c7438c476626780262ecb4ec637f93b72))
* throw errors rather than sending responses in query param handlers ([#1393](https://github.com/clevercanary/hca-atlas-tracker/issues/1393)) ([#1415](https://github.com/clevercanary/hca-atlas-tracker/issues/1415)) ([6570412](https://github.com/clevercanary/hca-atlas-tracker/commit/6570412c7438c476626780262ecb4ec637f93b72))


### Build System

* pin Node base image to 22.13.0 and drop unpinned 'n' installer ([#1063](https://github.com/clevercanary/hca-atlas-tracker/issues/1063)) ([#1420](https://github.com/clevercanary/hca-atlas-tracker/issues/1420)) ([6dcc3de](https://github.com/clevercanary/hca-atlas-tracker/commit/6dcc3de3443c2c9326c64e495f91384271fbc850))

## [1.76.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.75.0...v1.76.0) (2026-06-12)


### Features

* atlas status dashboard tab ([#1354](https://github.com/clevercanary/hca-atlas-tracker/issues/1354)) ([#1408](https://github.com/clevercanary/hca-atlas-tracker/issues/1408)) ([b9129f1](https://github.com/clevercanary/hca-atlas-tracker/commit/b9129f1ea34c4d3684894e68a9b60d544b655a90))


### Content

* tweak home/landing page copy (hero + sign-in card) ([#1405](https://github.com/clevercanary/hca-atlas-tracker/issues/1405)) ([#1406](https://github.com/clevercanary/hca-atlas-tracker/issues/1406)) ([a2b0488](https://github.com/clevercanary/hca-atlas-tracker/commit/a2b0488272199e7149f1ee41ae42f3e3826aca21))

## [1.75.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.74.0...v1.75.0) (2026-06-11)


### Features

* add api to get metadata coverage reports for atlases ([#1274](https://github.com/clevercanary/hca-atlas-tracker/issues/1274)) ([#1395](https://github.com/clevercanary/hca-atlas-tracker/issues/1395)) ([ca00405](https://github.com/clevercanary/hca-atlas-tracker/commit/ca0040578b1aca85af016031ff51b28f5f36e138))
* add styled home/login landing page and gate the app with auth middleware ([#1353](https://github.com/clevercanary/hca-atlas-tracker/issues/1353)) ([#1397](https://github.com/clevercanary/hca-atlas-tracker/issues/1397)) ([ad05da7](https://github.com/clevercanary/hca-atlas-tracker/commit/ad05da7e7d7df7882c68e6c51717f9fabd45b318))


### Bug Fixes

* eliminate auth flash on protected pages ([#1358](https://github.com/clevercanary/hca-atlas-tracker/issues/1358)) ([#1391](https://github.com/clevercanary/hca-atlas-tracker/issues/1391)) ([6acf9a9](https://github.com/clevercanary/hca-atlas-tracker/commit/6acf9a909de4005eb08b58f537f6040bd4c94e8a))
* require nextauth_secret so the auth middleware can validate sessions ([#1400](https://github.com/clevercanary/hca-atlas-tracker/issues/1400)) ([#1401](https://github.com/clevercanary/hca-atlas-tracker/issues/1401)) ([b57d072](https://github.com/clevercanary/hca-atlas-tracker/commit/b57d072555c3eb1613a3bfa8e4f9bbb20e55e110))


### Chores

* upgrade to next.js 16 + new findable-ui major (phase 2 from findable-ui[#952](https://github.com/clevercanary/hca-atlas-tracker/issues/952)) ([#1359](https://github.com/clevercanary/hca-atlas-tracker/issues/1359)) ([#1388](https://github.com/clevercanary/hca-atlas-tracker/issues/1388)) ([4a88808](https://github.com/clevercanary/hca-atlas-tracker/commit/4a88808fe9bf1bdcd418872ceb3515b6c4e9b3bc))


### Documentation

* correct comment to refer to `obs` and `cell` as separate entities ([#1398](https://github.com/clevercanary/hca-atlas-tracker/issues/1398)) ([#1399](https://github.com/clevercanary/hca-atlas-tracker/issues/1399)) ([369ab69](https://github.com/clevercanary/hca-atlas-tracker/commit/369ab69244131ea53e6e0040b80db367bbd1ff58))

## [1.74.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.73.0...v1.74.0) (2026-06-09)


### Features

* add atlas status summary api ([#1339](https://github.com/clevercanary/hca-atlas-tracker/issues/1339)) ([#1352](https://github.com/clevercanary/hca-atlas-tracker/issues/1352)) ([f01601a](https://github.com/clevercanary/hca-atlas-tracker/commit/f01601a4030a65a15814a489c52ea3526431d646))

## [1.73.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.72.0...v1.73.0) (2026-06-05)


### Features

* global lists: move title into a tooltip (remove title column) ([#1348](https://github.com/clevercanary/hca-atlas-tracker/issues/1348)) ([#1349](https://github.com/clevercanary/hca-atlas-tracker/issues/1349)) ([6f9867d](https://github.com/clevercanary/hca-atlas-tracker/commit/6f9867d681ef2164193558ccee101954770dc162))
* group global source studies filters into sections; reorder top-nav ([#1345](https://github.com/clevercanary/hca-atlas-tracker/issues/1345)) ([#1346](https://github.com/clevercanary/hca-atlas-tracker/issues/1346)) ([a7465fd](https://github.com/clevercanary/hca-atlas-tracker/commit/a7465fd1e9cfe2d68e1be26b7f0568c34a6b9d03))

## [1.72.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.71.0...v1.72.0) (2026-06-05)


### Features

* add disease filter to global source datasets list ([#1328](https://github.com/clevercanary/hca-atlas-tracker/issues/1328)) ([#1331](https://github.com/clevercanary/hca-atlas-tracker/issues/1331)) ([c5e8425](https://github.com/clevercanary/hca-atlas-tracker/commit/c5e8425d848ab2ef10329c6c4f2d541aba84647c))
* add journal filter to global source studies page ([#1315](https://github.com/clevercanary/hca-atlas-tracker/issues/1315)) ([#1337](https://github.com/clevercanary/hca-atlas-tracker/issues/1337)) ([fcfeca6](https://github.com/clevercanary/hca-atlas-tracker/commit/fcfeca686df223e5095cf29493ead90a6d2e6fdd))
* collapse mid-priority nav items into a more menu at sm/md viewports ([#1305](https://github.com/clevercanary/hca-atlas-tracker/issues/1305)) ([#1338](https://github.com/clevercanary/hca-atlas-tracker/issues/1338)) ([868810e](https://github.com/clevercanary/hca-atlas-tracker/commit/868810e56dc612c764047f7a6107bc77776929f4))
* column cleanup: global source datasets and integrated objects fit 1728×958 ([#1313](https://github.com/clevercanary/hca-atlas-tracker/issues/1313)) ([#1332](https://github.com/clevercanary/hca-atlas-tracker/issues/1332)) ([4e0dfee](https://github.com/clevercanary/hca-atlas-tracker/commit/4e0dfee7be2b7822559b821f8301b54bcade6afb))
* group global filters into sections (integrated objects & source datasets) ([#1343](https://github.com/clevercanary/hca-atlas-tracker/issues/1343)) ([#1344](https://github.com/clevercanary/hca-atlas-tracker/issues/1344)) ([178b688](https://github.com/clevercanary/hca-atlas-tracker/commit/178b688aae86af7d89d66d386226b2dbf3d2199f))
* make disease and suspension type columns toggleable on global lists ([#1335](https://github.com/clevercanary/hca-atlas-tracker/issues/1335)) ([#1336](https://github.com/clevercanary/hca-atlas-tracker/issues/1336)) ([915eaf9](https://github.com/clevercanary/hca-atlas-tracker/commit/915eaf9a684dffc71530deafe0ce1b3c2057c9e9))
* return component atlas lists from source dataset list apis ([#1320](https://github.com/clevercanary/hca-atlas-tracker/issues/1320)) ([#1340](https://github.com/clevercanary/hca-atlas-tracker/issues/1340)) ([d0ce390](https://github.com/clevercanary/hca-atlas-tracker/commit/d0ce39006af5887c6fa91c0b488f9346554c5096))

## [1.71.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.70.0...v1.71.0) (2026-06-03)


### Features

* add hca tier-1 status filter to global source datasets and integrated objects lists ([#1327](https://github.com/clevercanary/hca-atlas-tracker/issues/1327)) ([#1330](https://github.com/clevercanary/hca-atlas-tracker/issues/1330)) ([9ffd0b3](https://github.com/clevercanary/hca-atlas-tracker/commit/9ffd0b3513c0c1934fdce0abdc669752a2b83f5a))
* clean up atlases columns and filters ([#1314](https://github.com/clevercanary/hca-atlas-tracker/issues/1314)) ([#1333](https://github.com/clevercanary/hca-atlas-tracker/issues/1333)) ([14f47ea](https://github.com/clevercanary/hca-atlas-tracker/commit/14f47ea7aaa8d701d299c545becf627ae7733f87))
* show draft pill instead of unpublished text in release date column ([#1323](https://github.com/clevercanary/hca-atlas-tracker/issues/1323)) ([#1326](https://github.com/clevercanary/hca-atlas-tracker/issues/1326)) ([7200a3a](https://github.com/clevercanary/hca-atlas-tracker/commit/7200a3ae66bb01122ff33384997cf8d77b1c81ac))

## [1.70.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.69.0...v1.70.0) (2026-06-02)


### Features

* add cap ingest status to global source datasets and integrated objects lists ([#1312](https://github.com/clevercanary/hca-atlas-tracker/issues/1312)) ([#1324](https://github.com/clevercanary/hca-atlas-tracker/issues/1324)) ([138d9c1](https://github.com/clevercanary/hca-atlas-tracker/commit/138d9c1abc68110147f146a4394c2505eae756d2))

## [1.69.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.68.0...v1.69.0) (2026-06-02)


### Features

* add published cap ingest status when a cap url is set ([#1311](https://github.com/clevercanary/hca-atlas-tracker/issues/1311)) ([#1322](https://github.com/clevercanary/hca-atlas-tracker/issues/1322)) ([ada6b55](https://github.com/clevercanary/hca-atlas-tracker/commit/ada6b557da8c1ea8b2885fe3c3eb526103f9cf78))
* disable s3 sync api route and remove button ([#1277](https://github.com/clevercanary/hca-atlas-tracker/issues/1277)) ([#1318](https://github.com/clevercanary/hca-atlas-tracker/issues/1318)) ([5b5de27](https://github.com/clevercanary/hca-atlas-tracker/commit/5b5de27402f170ae00c1c800707bd2f016a769ac))
* drop unused `integrity_error` column ([#1262](https://github.com/clevercanary/hca-atlas-tracker/issues/1262)) ([#1308](https://github.com/clevercanary/hca-atlas-tracker/issues/1308)) ([7e43bc9](https://github.com/clevercanary/hca-atlas-tracker/commit/7e43bc9b0c481213f43e302fcde8658703403fac))
* require that validation results timestamp be an actual timestamp ([#1286](https://github.com/clevercanary/hca-atlas-tracker/issues/1286)) ([#1307](https://github.com/clevercanary/hca-atlas-tracker/issues/1307)) ([5b8f602](https://github.com/clevercanary/hca-atlas-tracker/commit/5b8f6029e8abd36510c03566083eea0f22fbdd1a))
* save metadata coverage from file validation results ([#1273](https://github.com/clevercanary/hca-atlas-tracker/issues/1273)) ([#1316](https://github.com/clevercanary/hca-atlas-tracker/issues/1316)) ([51ddd72](https://github.com/clevercanary/hca-atlas-tracker/commit/51ddd7217e8b7d0a63ed696c7b94edd95927ab4c))
* show file validation error message in tooltip on status chip ([#1288](https://github.com/clevercanary/hca-atlas-tracker/issues/1288)) ([#1306](https://github.com/clevercanary/hca-atlas-tracker/issues/1306)) ([df9ea0e](https://github.com/clevercanary/hca-atlas-tracker/commit/df9ea0e4ebf67513ae23c90aee38e8d52a35963b))
* style validation error reports per cc-design[#311](https://github.com/clevercanary/hca-atlas-tracker/issues/311) ([#1310](https://github.com/clevercanary/hca-atlas-tracker/issues/1310)) ([#1317](https://github.com/clevercanary/hca-atlas-tracker/issues/1317)) ([d1f523f](https://github.com/clevercanary/hca-atlas-tracker/commit/d1f523ff075bc2fd634dad2e5871dcd2bb2fa592))


### Bug Fixes

* detail-page back arrow should return to the originating list ([#1299](https://github.com/clevercanary/hca-atlas-tracker/issues/1299)) ([#1304](https://github.com/clevercanary/hca-atlas-tracker/issues/1304)) ([e70184b](https://github.com/clevercanary/hca-atlas-tracker/commit/e70184b5c89bb799da129fc0f3c0bdcf26e65d52))


### Documentation

* **prd:** Metadata Coverage ([#1301](https://github.com/clevercanary/hca-atlas-tracker/issues/1301)) ([177e624](https://github.com/clevercanary/hca-atlas-tracker/commit/177e624c5012f99f7635c5e61c49c669f3517dd0))
* **prd:** metadata distributions — sibling to metadata coverage ([#1280](https://github.com/clevercanary/hca-atlas-tracker/issues/1280)) ([5b55644](https://github.com/clevercanary/hca-atlas-tracker/commit/5b55644b466e119a3eb76220ced7b2d171455730))
* **prd:** Metadata Distributions ([#1302](https://github.com/clevercanary/hca-atlas-tracker/issues/1302)) ([5b55644](https://github.com/clevercanary/hca-atlas-tracker/commit/5b55644b466e119a3eb76220ced7b2d171455730))

## [1.68.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.67.0...v1.68.0) (2026-05-26)


### Features

* add api to get all source datasets across atlases ([#1267](https://github.com/clevercanary/hca-atlas-tracker/issues/1267)) ([#1290](https://github.com/clevercanary/hca-atlas-tracker/issues/1290)) ([bffd262](https://github.com/clevercanary/hca-atlas-tracker/commit/bffd2622acf0bf82f68fb467078abde5ef9a1649))
* add api to get all source studies across atlases ([#1272](https://github.com/clevercanary/hca-atlas-tracker/issues/1272)) ([#1294](https://github.com/clevercanary/hca-atlas-tracker/issues/1294)) ([799699d](https://github.com/clevercanary/hca-atlas-tracker/commit/799699d849d6dbbb61b45b502aaa9755edca66ae))
* add api to list all component atlases across atlases ([#1268](https://github.com/clevercanary/hca-atlas-tracker/issues/1268)) ([#1291](https://github.com/clevercanary/hca-atlas-tracker/issues/1291)) ([9ecbb61](https://github.com/clevercanary/hca-atlas-tracker/commit/9ecbb611d593a324a4af5cf2752ccd5b94be979d))
* ignore validation results in sns message and save error when claim check is unavailable ([#1275](https://github.com/clevercanary/hca-atlas-tracker/issues/1275)) ([#1283](https://github.com/clevercanary/hca-atlas-tracker/issues/1283)) ([9d0cf8a](https://github.com/clevercanary/hca-atlas-tracker/commit/9d0cf8a5921211e92de21e9f59c3fd1a99348dcc))
* rename top-nav metadata tab to metadata dictionary ([#1276](https://github.com/clevercanary/hca-atlas-tracker/issues/1276)) ([#1278](https://github.com/clevercanary/hca-atlas-tracker/issues/1278)) ([3a11e1e](https://github.com/clevercanary/hca-atlas-tracker/commit/3a11e1e0a30cf21b37645104074fd9af50992437))
* top-nav: global integrated objects list (client-side filtering) ([#1271](https://github.com/clevercanary/hca-atlas-tracker/issues/1271)) ([#1293](https://github.com/clevercanary/hca-atlas-tracker/issues/1293)) ([c393b33](https://github.com/clevercanary/hca-atlas-tracker/commit/c393b3336664b25f78e07831b0efeaeb024e6488))
* top-nav: global source datasets list (client-side filtering) ([#1270](https://github.com/clevercanary/hca-atlas-tracker/issues/1270)) ([#1292](https://github.com/clevercanary/hca-atlas-tracker/issues/1292)) ([c2fc163](https://github.com/clevercanary/hca-atlas-tracker/commit/c2fc163a52fbf1fd54540785dafc7f931b05eb9a))
* top-nav: global source studies list (client-side filtering) ([#1269](https://github.com/clevercanary/hca-atlas-tracker/issues/1269)) ([#1296](https://github.com/clevercanary/hca-atlas-tracker/issues/1296)) ([94eeb10](https://github.com/clevercanary/hca-atlas-tracker/commit/94eeb105bfadf2479648c472f82189e4f54e245b))
* validate claim check json size based on soft and hard thresholds before parsing ([#1265](https://github.com/clevercanary/hca-atlas-tracker/issues/1265)) ([#1287](https://github.com/clevercanary/hca-atlas-tracker/issues/1287)) ([bf71bfd](https://github.com/clevercanary/hca-atlas-tracker/commit/bf71bfdc3e1de81879a661fe854deb3460764c41))
* **validation-status:** adopt new validation summary icons from cc-design[#310](https://github.com/clevercanary/hca-atlas-tracker/issues/310) ([#1295](https://github.com/clevercanary/hca-atlas-tracker/issues/1295)) ([#1297](https://github.com/clevercanary/hca-atlas-tracker/issues/1297)) ([6eba6de](https://github.com/clevercanary/hca-atlas-tracker/commit/6eba6de26f4cc7b068db871cc026f2f9ffb5c0bd))

## [1.67.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.66.1...v1.67.0) (2026-05-17)


### Features

* display validation status chips for invalid integrity and missing results ([#1263](https://github.com/clevercanary/hca-atlas-tracker/issues/1263)) ([#1264](https://github.com/clevercanary/hca-atlas-tracker/issues/1264)) ([34ea2e1](https://github.com/clevercanary/hca-atlas-tracker/commit/34ea2e1880c8287594b602673df1951d325e6df0))
* pass VALIDATION_RESULTS_BUCKET to validator container at SubmitJob ([#1254](https://github.com/clevercanary/hca-atlas-tracker/issues/1254)) ([#1260](https://github.com/clevercanary/hca-atlas-tracker/issues/1260)) ([17ec311](https://github.com/clevercanary/hca-atlas-tracker/commit/17ec3113696c1748d3416bcd2102efaf6ab3fc6b))
* save file validation results from s3 object when available ([#1226](https://github.com/clevercanary/hca-atlas-tracker/issues/1226)) ([#1231](https://github.com/clevercanary/hca-atlas-tracker/issues/1231)) ([2f600bc](https://github.com/clevercanary/hca-atlas-tracker/commit/2f600bcdc30b095f03d48c69a9baa627f9f1a026))
* tracker reads validation-results bucket from AWS_VALIDATION_RESULTS_BUCKET ([#1255](https://github.com/clevercanary/hca-atlas-tracker/issues/1255)) ([#1261](https://github.com/clevercanary/hca-atlas-tracker/issues/1261)) ([209164d](https://github.com/clevercanary/hca-atlas-tracker/commit/209164d040d5881695f9e8b5ea4ab7124af67b91))
* update metadata entity creation functions for consistency and simplicity ([#1233](https://github.com/clevercanary/hca-atlas-tracker/issues/1233)) ([#1236](https://github.com/clevercanary/hca-atlas-tracker/issues/1236)) ([c025d17](https://github.com/clevercanary/hca-atlas-tracker/commit/c025d17cca04729f41953b3c0e5454088857a322))
* update test file and validation results generators to use app code where appropriate ([#1154](https://github.com/clevercanary/hca-atlas-tracker/issues/1154)) ([#1232](https://github.com/clevercanary/hca-atlas-tracker/issues/1232)) ([a179280](https://github.com/clevercanary/hca-atlas-tracker/commit/a1792801959b627a6e06c7deaa56a2bfc82b7c2f))
* validate bucket name in `getDataBucketName` ([#1234](https://github.com/clevercanary/hca-atlas-tracker/issues/1234)) ([#1235](https://github.com/clevercanary/hca-atlas-tracker/issues/1235)) ([7e78c32](https://github.com/clevercanary/hca-atlas-tracker/commit/7e78c3288d20f4b1e8453a2151f8ad0ae71ac755))


### Bug Fixes

* revert providers outside ErrorBoundary and upgrade findable-ui to v51.1.0 ([#1225](https://github.com/clevercanary/hca-atlas-tracker/issues/1225)) ([87cff86](https://github.com/clevercanary/hca-atlas-tracker/commit/87cff865314f0fb969acbbc45fa36a786065f8d0))
* run `npm audit fix` to resolve vulnerabilities via non-breaking updates ([#1238](https://github.com/clevercanary/hca-atlas-tracker/issues/1238)) ([#1245](https://github.com/clevercanary/hca-atlas-tracker/issues/1245)) ([2d4ae2e](https://github.com/clevercanary/hca-atlas-tracker/commit/2d4ae2e6390a4b5e48f9896ac6e2ac5705b83a0b))
* upgrade python dependencies to resolve vulnerabilities ([#1250](https://github.com/clevercanary/hca-atlas-tracker/issues/1250)) ([#1251](https://github.com/clevercanary/hca-atlas-tracker/issues/1251)) ([ef74c7c](https://github.com/clevercanary/hca-atlas-tracker/commit/ef74c7cbea01b16a4acd0059793195c7fb15540d))


### Chores

* remove `confirmFileExistsOnAtlas` and clarify `confirmFilesExistOnAtlas` name ([#1257](https://github.com/clevercanary/hca-atlas-tracker/issues/1257)) ([#1258](https://github.com/clevercanary/hca-atlas-tracker/issues/1258)) ([308bb00](https://github.com/clevercanary/hca-atlas-tracker/commit/308bb0002d49e44a26ca39879c7411b394c6836e))
* upgrade jest ([#1242](https://github.com/clevercanary/hca-atlas-tracker/issues/1242)) ([#1252](https://github.com/clevercanary/hca-atlas-tracker/issues/1252)) ([15c638e](https://github.com/clevercanary/hca-atlas-tracker/commit/15c638eb5813ebaf019d09b12441c33c6037b99d))
* use `tsx` instead of `esrun` ([#1241](https://github.com/clevercanary/hca-atlas-tracker/issues/1241)) ([#1249](https://github.com/clevercanary/hca-atlas-tracker/issues/1249)) ([917886c](https://github.com/clevercanary/hca-atlas-tracker/commit/917886c631077e05c7b8834172d44db459046a2d))


### Documentation

* add section regarding type safety and assertions to CLAUDE.md ([#1204](https://github.com/clevercanary/hca-atlas-tracker/issues/1204)) ([#1228](https://github.com/clevercanary/hca-atlas-tracker/issues/1228)) ([547fdcf](https://github.com/clevercanary/hca-atlas-tracker/commit/547fdcfb83db1e5d2abf06482c325433700c76a4))
* PRD for validation metadata via S3 claim check ([#1168](https://github.com/clevercanary/hca-atlas-tracker/issues/1168)) ([7fbbccb](https://github.com/clevercanary/hca-atlas-tracker/commit/7fbbccb0506b75356c46846f6eec78482d6d26a2))
* split claim check to dedicated validation-results bucket ([#1240](https://github.com/clevercanary/hca-atlas-tracker/issues/1240)) ([f015a48](https://github.com/clevercanary/hca-atlas-tracker/commit/f015a48d691e742450bbe5c62b77ed66d158e2c5))


### Code Refactoring

* update modules imported by service layer to enable service use in scripts ([#1229](https://github.com/clevercanary/hca-atlas-tracker/issues/1229)) ([#1230](https://github.com/clevercanary/hca-atlas-tracker/issues/1230)) ([dc3b176](https://github.com/clevercanary/hca-atlas-tracker/commit/dc3b176123968522524118d777b54733797260bf))


### Tests

* add missing tests for non-latest file cases in apis ([#1125](https://github.com/clevercanary/hca-atlas-tracker/issues/1125)) ([#1259](https://github.com/clevercanary/hca-atlas-tracker/issues/1259)) ([d30387e](https://github.com/clevercanary/hca-atlas-tracker/commit/d30387e0d94ad6cdb9e0b5ceae160a005ae83db1))

## [1.66.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.66.0...v1.66.1) (2026-04-27)


### Bug Fixes

* move validation summary tooltip to right with arrow ([#1222](https://github.com/clevercanary/hca-atlas-tracker/issues/1222)) ([68b798f](https://github.com/clevercanary/hca-atlas-tracker/commit/68b798fba07acb4219c00cef10cc300dea95d94d))
* move validation summary tooltip to right with arrow ([#1223](https://github.com/clevercanary/hca-atlas-tracker/issues/1223)) ([68b798f](https://github.com/clevercanary/hca-atlas-tracker/commit/68b798fba07acb4219c00cef10cc300dea95d94d))
* rename Icon to ValidatorIcon to avoid Next.js route conflict ([#1220](https://github.com/clevercanary/hca-atlas-tracker/issues/1220)) ([ab14cf8](https://github.com/clevercanary/hca-atlas-tracker/commit/ab14cf8b3ebdf8b63fa5f4a93a918489d95f4858))

## [1.66.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.65.0...v1.66.0) (2026-04-27)


### Features

* add link to CAP Upload hover text ([#1213](https://github.com/clevercanary/hca-atlas-tracker/issues/1213)) ([1f9d2e5](https://github.com/clevercanary/hca-atlas-tracker/commit/1f9d2e5d468b20185a29c149b35cdf5a0a7c1b01))
* add link to CAP Upload hover text ([#1215](https://github.com/clevercanary/hca-atlas-tracker/issues/1215)) ([1f9d2e5](https://github.com/clevercanary/hca-atlas-tracker/commit/1f9d2e5d468b20185a29c149b35cdf5a0a7c1b01))
* surface warning state and error/warning counts in validation summary ([#1214](https://github.com/clevercanary/hca-atlas-tracker/issues/1214)) ([00dc040](https://github.com/clevercanary/hca-atlas-tracker/commit/00dc040ae9a6362ba439b9873e5fdb891b7e7568))


### Bug Fixes

* move ExploreStateProvider inside ErrorBoundary to prevent crash loop ([#1218](https://github.com/clevercanary/hca-atlas-tracker/issues/1218)) ([43cf4c8](https://github.com/clevercanary/hca-atlas-tracker/commit/43cf4c80daf82ad957e68d8143ffea0cfa030720))

## [1.65.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.64.0...v1.65.0) (2026-04-25)


### Features

* add editable download name to source dataset and integrated object forms ([#1177](https://github.com/clevercanary/hca-atlas-tracker/issues/1177)) ([#1201](https://github.com/clevercanary/hca-atlas-tracker/issues/1201)) ([d44978a](https://github.com/clevercanary/hca-atlas-tracker/commit/d44978a720e31fec8ece836f8bb9911cd9356fdb))
* add error and warning counts to validation summary data ([#1188](https://github.com/clevercanary/hca-atlas-tracker/issues/1188)) ([#1203](https://github.com/clevercanary/hca-atlas-tracker/issues/1203)) ([bd325a6](https://github.com/clevercanary/hca-atlas-tracker/commit/bd325a693d23b2baabae536a298c22cba8171cf3))
* format "Uploaded At" column as human-readable date + time ([#1208](https://github.com/clevercanary/hca-atlas-tracker/issues/1208)) ([b69a269](https://github.com/clevercanary/hca-atlas-tracker/commit/b69a2694752c0af8921653cf454fc8bb2c1b53c5))
* rename CAP to "CAP Upload" and add validator hover descriptions ([#1197](https://github.com/clevercanary/hca-atlas-tracker/issues/1197)) ([#1207](https://github.com/clevercanary/hca-atlas-tracker/issues/1207)) ([aca6acf](https://github.com/clevercanary/hca-atlas-tracker/commit/aca6acf166acdf0ce36dd0ecc626f0cac5a780cc))


### Bug Fixes

* link sd: confusing selection ux ([#1200](https://github.com/clevercanary/hca-atlas-tracker/issues/1200)) ([#1210](https://github.com/clevercanary/hca-atlas-tracker/issues/1210)) ([756a656](https://github.com/clevercanary/hca-atlas-tracker/commit/756a656f9c5413876429d46b77a26ac8af466bf8))
* replace MUI Link with Next.js Link to fix createElement crash ([#1211](https://github.com/clevercanary/hca-atlas-tracker/issues/1211)) ([8e1b486](https://github.com/clevercanary/hca-atlas-tracker/commit/8e1b486e96240574b40b6fa5e36a657a6052eec8))
* validation summary back arrow returns to originating list ([#1206](https://github.com/clevercanary/hca-atlas-tracker/issues/1206)) ([0ca21cb](https://github.com/clevercanary/hca-atlas-tracker/commit/0ca21cbc9b0165715ef2121db28d956c3beeee46))
* validation summary link crashes with createElement error ([#1212](https://github.com/clevercanary/hca-atlas-tracker/issues/1212)) ([8e1b486](https://github.com/clevercanary/hca-atlas-tracker/commit/8e1b486e96240574b40b6fa5e36a657a6052eec8))


### Code Refactoring

* rename atlas "Status" label to "OC Endorsed" ([#1196](https://github.com/clevercanary/hca-atlas-tracker/issues/1196)) ([f65d1c7](https://github.com/clevercanary/hca-atlas-tracker/commit/f65d1c7dcdfd861106ec7c76e0386d6769e0fe52))
* rename atlas "Status" label to "OC Endorsed" ([#1209](https://github.com/clevercanary/hca-atlas-tracker/issues/1209)) ([f65d1c7](https://github.com/clevercanary/hca-atlas-tracker/commit/f65d1c7dcdfd861106ec7c76e0386d6769e0fe52))

## [1.64.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.63.1...v1.64.0) (2026-04-22)


### Features

* show (0) count on atlas tab headers when lists are empty ([#1180](https://github.com/clevercanary/hca-atlas-tracker/issues/1180)) ([f62cf3c](https://github.com/clevercanary/hca-atlas-tracker/commit/f62cf3c100491b054c9c7eb0bf67ab42a6df91d4))
* show (0) count on atlas tab headers when lists are empty ([#1194](https://github.com/clevercanary/hca-atlas-tracker/issues/1194)) ([f62cf3c](https://github.com/clevercanary/hca-atlas-tracker/commit/f62cf3c100491b054c9c7eb0bf67ab42a6df91d4))

## [1.63.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.63.0...v1.63.1) (2026-04-22)


### Bug Fixes

* bump Validation Summary min-width from 180px to 200px ([#1190](https://github.com/clevercanary/hca-atlas-tracker/issues/1190)) ([c7cb81d](https://github.com/clevercanary/hca-atlas-tracker/commit/c7cb81d22b019d183049e8a26fb5424d2a300fd7))
* bump Validation Summary min-width to 200px ([#1192](https://github.com/clevercanary/hca-atlas-tracker/issues/1192)) ([c7cb81d](https://github.com/clevercanary/hca-atlas-tracker/commit/c7cb81d22b019d183049e8a26fb5424d2a300fd7))

## [1.63.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.62.0...v1.63.0) (2026-04-22)


### Features

* increase min-width of Validation Summary columns ([#1190](https://github.com/clevercanary/hca-atlas-tracker/issues/1190)) ([be2b2c1](https://github.com/clevercanary/hca-atlas-tracker/commit/be2b2c130590da31eb522fa66e49787c111f6364))
* increase min-width of Validation Summary columns ([#1191](https://github.com/clevercanary/hca-atlas-tracker/issues/1191)) ([be2b2c1](https://github.com/clevercanary/hca-atlas-tracker/commit/be2b2c130590da31eb522fa66e49787c111f6364))
* persist and expose hcaCellAnnotation validator report ([#1185](https://github.com/clevercanary/hca-atlas-tracker/issues/1185)) ([#1186](https://github.com/clevercanary/hca-atlas-tracker/issues/1186)) ([7af25f4](https://github.com/clevercanary/hca-atlas-tracker/commit/7af25f4370516d7571b76d85b8e77a5f1b00dc5b))

## [1.62.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.61.0...v1.62.0) (2026-04-22)


### Features

* make table headers sticky for source dataset and integrated object tables ([#1178](https://github.com/clevercanary/hca-atlas-tracker/issues/1178)) ([4126e11](https://github.com/clevercanary/hca-atlas-tracker/commit/4126e11677c929203bd10c2b2924a4425a3babc7))
* rename "HCA" to "HCA Tier-1" in validation summary column ([#1175](https://github.com/clevercanary/hca-atlas-tracker/issues/1175)) ([3d84f45](https://github.com/clevercanary/hca-atlas-tracker/commit/3d84f4526afe4c7b54c02072095a11f3868f80a8))
* rename "Publication Status" to "Study Status" and "Published At" to "Release Date" ([#1176](https://github.com/clevercanary/hca-atlas-tracker/issues/1176)) ([b9c956d](https://github.com/clevercanary/hca-atlas-tracker/commit/b9c956db4b76d874062635d498864166ab7dfa1f))
* rename "Requested" validation status label to "In Progress" ([#1169](https://github.com/clevercanary/hca-atlas-tracker/issues/1169)) ([e9f3b06](https://github.com/clevercanary/hca-atlas-tracker/commit/e9f3b0632d9511398d99c0be5b6a4aa5dc211fb4))
* rename "Title" field to "Dataset Title" and "Integrated Object Title" ([#1174](https://github.com/clevercanary/hca-atlas-tracker/issues/1174)) ([cf1fdf2](https://github.com/clevercanary/hca-atlas-tracker/commit/cf1fdf27593a22db078e839bb60a72bd3064a655))
* split "Updates Required" CAP ingest status into distinct statuses ([#1179](https://github.com/clevercanary/hca-atlas-tracker/issues/1179)) ([3349365](https://github.com/clevercanary/hca-atlas-tracker/commit/3349365c00516c1a62805df1bed979db5e54097d))


### Bug Fixes

* fix in-place array mutation in viewsourcedatasets sort ([#1181](https://github.com/clevercanary/hca-atlas-tracker/issues/1181)) ([#1182](https://github.com/clevercanary/hca-atlas-tracker/issues/1182)) ([8fb0289](https://github.com/clevercanary/hca-atlas-tracker/commit/8fb02897591eeca20dcb8a51536e06af00b7f122))


### Chores

* enable prettier-plugin-organize-imports ([#1171](https://github.com/clevercanary/hca-atlas-tracker/issues/1171)) ([#1172](https://github.com/clevercanary/hca-atlas-tracker/issues/1172)) ([288beb1](https://github.com/clevercanary/hca-atlas-tracker/commit/288beb1e22635b98b26145e2da8c03ed02676d30))
* upgrade findable-ui from 50.7.0 to 51.0.0 ([#1183](https://github.com/clevercanary/hca-atlas-tracker/issues/1183)) ([#1184](https://github.com/clevercanary/hca-atlas-tracker/issues/1184)) ([bda0586](https://github.com/clevercanary/hca-atlas-tracker/commit/bda05866402e707510877425105d8d9a3a0aa982))

## [1.61.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.60.0...v1.61.0) (2026-04-15)


### Features

* add backend support for creating new atlas revisions ([#1137](https://github.com/clevercanary/hca-atlas-tracker/issues/1137)) ([#1140](https://github.com/clevercanary/hca-atlas-tracker/issues/1140)) ([c29b177](https://github.com/clevercanary/hca-atlas-tracker/commit/c29b177a79ff87c04a24ac6cc6224790e9a3a7eb))
* add button to create a new atlas revision ([#1138](https://github.com/clevercanary/hca-atlas-tracker/issues/1138)) ([#1157](https://github.com/clevercanary/hca-atlas-tracker/issues/1157)) ([1c5d1dc](https://github.com/clevercanary/hca-atlas-tracker/commit/1c5d1dc47d3062835b926450f8a4852ddac29606))
* add metadata link to header navigation ([#1155](https://github.com/clevercanary/hca-atlas-tracker/issues/1155)) ([#1156](https://github.com/clevercanary/hca-atlas-tracker/issues/1156)) ([793e50f](https://github.com/clevercanary/hca-atlas-tracker/commit/793e50f0e4206cbeb3dc2208d0c14185de2fc939))
* add short name slug column and unique constraint with version ([#1148](https://github.com/clevercanary/hca-atlas-tracker/issues/1148), [#1149](https://github.com/clevercanary/hca-atlas-tracker/issues/1149)) ([#1153](https://github.com/clevercanary/hca-atlas-tracker/issues/1153)) ([332dc2c](https://github.com/clevercanary/hca-atlas-tracker/commit/332dc2c7ceed784e5c414f9c27b3612c8683a151))


### Chores

* upgrade findable-ui from 50.3.0 to 50.7.0 ([#1158](https://github.com/clevercanary/hca-atlas-tracker/issues/1158)) ([#1159](https://github.com/clevercanary/hca-atlas-tracker/issues/1159)) ([b8afdde](https://github.com/clevercanary/hca-atlas-tracker/commit/b8afdde6ca399b9f18ecbfddc978d614df37cb2e))

## [1.60.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.59.0...v1.60.0) (2026-04-03)


### Features

* strip -edit- suffix from uploaded filenames ([#1144](https://github.com/clevercanary/hca-atlas-tracker/issues/1144)) ([#1146](https://github.com/clevercanary/hca-atlas-tracker/issues/1146)) ([af7799c](https://github.com/clevercanary/hca-atlas-tracker/commit/af7799c1626e50b60d2846acff7f84ad208a1c6c))

## [1.59.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.58.0...v1.59.0) (2026-04-01)


### Features

* add powered-by-CleverCanary footer image ([#1139](https://github.com/clevercanary/hca-atlas-tracker/issues/1139)) ([#1141](https://github.com/clevercanary/hca-atlas-tracker/issues/1141)) ([325dc2d](https://github.com/clevercanary/hca-atlas-tracker/commit/325dc2d21d28ee83320776dd64a91e6ddebc27c6))
* add powered-by-CleverCanary footer image and upgrade findable-ui to v50 ([#1139](https://github.com/clevercanary/hca-atlas-tracker/issues/1139)) ([325dc2d](https://github.com/clevercanary/hca-atlas-tracker/commit/325dc2d21d28ee83320776dd64a91e6ddebc27c6))
* add public apis supporting atlas names ([#1117](https://github.com/clevercanary/hca-atlas-tracker/issues/1117)) ([#1134](https://github.com/clevercanary/hca-atlas-tracker/issues/1134)) ([3565dc7](https://github.com/clevercanary/hca-atlas-tracker/commit/3565dc7cb84caef2c8a2e35a91a7f788483b4b2c))
* use slug format for atlas short names in urls and s3 keys ([#1142](https://github.com/clevercanary/hca-atlas-tracker/issues/1142)) ([#1143](https://github.com/clevercanary/hca-atlas-tracker/issues/1143)) ([2add171](https://github.com/clevercanary/hca-atlas-tracker/commit/2add1716ab1f073f95f40e9620d5b799cf66001a))


### Bug Fixes

* use `baseFileName` for integrated object source datasets file name accessor key ([#1131](https://github.com/clevercanary/hca-atlas-tracker/issues/1131)) ([#1135](https://github.com/clevercanary/hca-atlas-tracker/issues/1135)) ([3721bf9](https://github.com/clevercanary/hca-atlas-tracker/commit/3721bf99943cdcc9975bb62f9eeebbd0f3335f72))

## [1.58.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.57.1...v1.58.0) (2026-03-16)


### Features

* add api allowing atlases to be published ([#1116](https://github.com/clevercanary/hca-atlas-tracker/issues/1116)) ([#1128](https://github.com/clevercanary/hca-atlas-tracker/issues/1128)) ([71efccc](https://github.com/clevercanary/hca-atlas-tracker/commit/71efccc6f39eb3f7f0ddcd3f5c2f1cce47ac99d6))
* add ui for published entities and for publishing an atlas ([#1130](https://github.com/clevercanary/hca-atlas-tracker/issues/1130)) ([#1132](https://github.com/clevercanary/hca-atlas-tracker/issues/1132)) ([fabe269](https://github.com/clevercanary/hca-atlas-tracker/commit/fabe26916018adf6220e07f9c91f7508bc61b6a5))
* build download filenames from base filename and version ([#1115](https://github.com/clevercanary/hca-atlas-tracker/issues/1115)) ([#1126](https://github.com/clevercanary/hca-atlas-tracker/issues/1126)) ([ff781a6](https://github.com/clevercanary/hca-atlas-tracker/commit/ff781a692420dc1a01540307003400340c682ebb))
* when a source study is edited to have an existing doi, replace it with the existing study ([#1122](https://github.com/clevercanary/hca-atlas-tracker/issues/1122)) ([#1133](https://github.com/clevercanary/hca-atlas-tracker/issues/1133)) ([482dce9](https://github.com/clevercanary/hca-atlas-tracker/commit/482dce934b860b267854ff69eff5e36e9f69f247))

## [1.57.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.57.0...v1.57.1) (2026-02-20)


### Bug Fixes

* allow content admins to edit DOI on existing source studies ([#1121](https://github.com/clevercanary/hca-atlas-tracker/issues/1121)) ([#1123](https://github.com/clevercanary/hca-atlas-tracker/issues/1123)) ([12ee300](https://github.com/clevercanary/hca-atlas-tracker/commit/12ee30019a436d7a690576515e805c6b8aec61ef))


### Documentation

* update Slice 9 public API access model ([#1120](https://github.com/clevercanary/hca-atlas-tracker/issues/1120)) ([67e690a](https://github.com/clevercanary/hca-atlas-tracker/commit/67e690acaffd60997c10bc1ada0925af424352f9))
* update Slice 9 public API to use CORS + rate limiting instead of bearer token [#1117](https://github.com/clevercanary/hca-atlas-tracker/issues/1117) ([67e690a](https://github.com/clevercanary/hca-atlas-tracker/commit/67e690acaffd60997c10bc1ada0925af424352f9))

## [1.57.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.56.0...v1.57.0) (2026-02-19)


### Features

* add atlas version columns ([#1107](https://github.com/clevercanary/hca-atlas-tracker/issues/1107)) ([#1114](https://github.com/clevercanary/hca-atlas-tracker/issues/1114)) ([5196152](https://github.com/clevercanary/hca-atlas-tracker/commit/5196152ad8501bb98ad7f19e5c336e5ea8d5ce80))
* add revision to component atlases and source datasets ([#1108](https://github.com/clevercanary/hca-atlas-tracker/issues/1108)) ([#1119](https://github.com/clevercanary/hca-atlas-tracker/issues/1119)) ([b338ddb](https://github.com/clevercanary/hca-atlas-tracker/commit/b338ddbca5aa2447474696ba16f00fe9f592a7a6))
* create and maintain concepts ([#1099](https://github.com/clevercanary/hca-atlas-tracker/issues/1099)) ([#1111](https://github.com/clevercanary/hca-atlas-tracker/issues/1111)) ([61b2b1d](https://github.com/clevercanary/hca-atlas-tracker/commit/61b2b1d857e463f132b901aa2928ce700b1a3fd2))
* filter source study form payload by publication status [#1113](https://github.com/clevercanary/hca-atlas-tracker/issues/1113) ([6a10083](https://github.com/clevercanary/hca-atlas-tracker/commit/6a1008344e3ed82cc350b4590a170288742787fb))


### Bug Fixes

* bug can't create or edit a source study ([#1113](https://github.com/clevercanary/hca-atlas-tracker/issues/1113)) ([#1118](https://github.com/clevercanary/hca-atlas-tracker/issues/1118)) ([6a10083](https://github.com/clevercanary/hca-atlas-tracker/commit/6a1008344e3ed82cc350b4590a170288742787fb))


### Documentation

* merge small FE tickets into full-stack tickets [#1041](https://github.com/clevercanary/hca-atlas-tracker/issues/1041) ([#1106](https://github.com/clevercanary/hca-atlas-tracker/issues/1106)) ([1313aea](https://github.com/clevercanary/hca-atlas-tracker/commit/1313aea63e6b71087a3ed4425c760d2558808581))

## [1.56.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.55.0...v1.56.0) (2026-02-10)


### Features

* remove default grouping on atlas list page ([#1091](https://github.com/clevercanary/hca-atlas-tracker/issues/1091)) ([#1092](https://github.com/clevercanary/hca-atlas-tracker/issues/1092)) ([9c4962e](https://github.com/clevercanary/hca-atlas-tracker/commit/9c4962eed01ce017ce339a4540aa12883621f253))


### Chores

* remove duplicate `await` ([#1085](https://github.com/clevercanary/hca-atlas-tracker/issues/1085)) ([#1087](https://github.com/clevercanary/hca-atlas-tracker/issues/1087)) ([f954b58](https://github.com/clevercanary/hca-atlas-tracker/commit/f954b5829c9854008525a86111121812f9af2e30))
* update findable-ui to latest ([#1075](https://github.com/clevercanary/hca-atlas-tracker/issues/1075)) ([#1076](https://github.com/clevercanary/hca-atlas-tracker/issues/1076)) ([ad026c9](https://github.com/clevercanary/hca-atlas-tracker/commit/ad026c912cb6adf65d5c135ff0138981c514b46c))
* update schema.sql to reflect source dataset versioning ([#1104](https://github.com/clevercanary/hca-atlas-tracker/issues/1104)) ([d5b3a19](https://github.com/clevercanary/hca-atlas-tracker/commit/d5b3a19c37cda37094cb2baa8afc88a0e90ded84))


### Documentation

* add CLAUDE.md for Claude Code project context ([#1105](https://github.com/clevercanary/hca-atlas-tracker/issues/1105)) ([c33b8f7](https://github.com/clevercanary/hca-atlas-tracker/commit/c33b8f7b490820c5cb8d5741edb7a967b724b866))
* add generation to concept key for upload scoping ([#1093](https://github.com/clevercanary/hca-atlas-tracker/issues/1093)) ([f2aba0b](https://github.com/clevercanary/hca-atlas-tracker/commit/f2aba0b850c1ceb6fc377b466cffe0f8bec4afda))
* add Published Atlas Public API feature (Slice 9) [#1041](https://github.com/clevercanary/hca-atlas-tracker/issues/1041) ([#1103](https://github.com/clevercanary/hca-atlas-tracker/issues/1103)) ([845ddd0](https://github.com/clevercanary/hca-atlas-tracker/commit/845ddd03f457e36f39a6efedd260dea96f7e062c))
* align column names - published_at and revision [#1041](https://github.com/clevercanary/hca-atlas-tracker/issues/1041) ([#1097](https://github.com/clevercanary/hca-atlas-tracker/issues/1097)) ([7c6c37c](https://github.com/clevercanary/hca-atlas-tracker/commit/7c6c37cbb7330d74a896dd3b0ac23561d08f5647))
* combine tickets 1.1 and 1.2 into single release unit [#1041](https://github.com/clevercanary/hca-atlas-tracker/issues/1041) ([#1098](https://github.com/clevercanary/hca-atlas-tracker/issues/1098)) ([96026fb](https://github.com/clevercanary/hca-atlas-tracker/commit/96026fbf155509c3a22e6147d2e1cc711c2b3990))
* combine tickets 4.2, 4.3, 4.4 into single release unit [#1041](https://github.com/clevercanary/hca-atlas-tracker/issues/1041) ([#1102](https://github.com/clevercanary/hca-atlas-tracker/issues/1102)) ([bec6849](https://github.com/clevercanary/hca-atlas-tracker/commit/bec68495270a75cbfd30d235292d95439d8dc905))
* use concept ID as SD/IO ID for stable identity [#1041](https://github.com/clevercanary/hca-atlas-tracker/issues/1041) ([#1096](https://github.com/clevercanary/hca-atlas-tracker/issues/1096)) ([2f0428f](https://github.com/clevercanary/hca-atlas-tracker/commit/2f0428f800beebc77bc1da968210aabdc8db43ac))


### Code Refactoring

* refactor linkedsourcedatasets to use entity table component and its own table hook ([#1003](https://github.com/clevercanary/hca-atlas-tracker/issues/1003)) ([#1089](https://github.com/clevercanary/hca-atlas-tracker/issues/1089)) ([1e81a89](https://github.com/clevercanary/hca-atlas-tracker/commit/1e81a891a5096ab8017be96bbdbd88e1c9dfbc1e))

## [1.55.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.54.0...v1.55.0) (2026-01-28)


### Features

* allow columns of integrated objects tabes to be sortable (just like source datasets) ([#1078](https://github.com/clevercanary/hca-atlas-tracker/issues/1078)) ([#1082](https://github.com/clevercanary/hca-atlas-tracker/issues/1082)) ([33acefe](https://github.com/clevercanary/hca-atlas-tracker/commit/33acefe21c23ccc0dcf8e0ecab2e9dd2e87a04d4))
* create multiple source dataset versions ([#1070](https://github.com/clevercanary/hca-atlas-tracker/issues/1070)) ([#1080](https://github.com/clevercanary/hca-atlas-tracker/issues/1080)) ([d4242cb](https://github.com/clevercanary/hca-atlas-tracker/commit/d4242cb8fbf5b23b0ad1369e31c083f90da405ed))
* show how count of linked source datasets on integrated object detail page  ([#1079](https://github.com/clevercanary/hca-atlas-tracker/issues/1079)) ([#1083](https://github.com/clevercanary/hca-atlas-tracker/issues/1083)) ([2a6f0ff](https://github.com/clevercanary/hca-atlas-tracker/commit/2a6f0ffddd1c4a43b2f590e6d75687f47ccdbb2b))

## [1.54.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.53.0...v1.54.0) (2026-01-27)


### Features

* add and use source dataset versioning columns ([#1069](https://github.com/clevercanary/hca-atlas-tracker/issues/1069)) ([#1072](https://github.com/clevercanary/hca-atlas-tracker/issues/1072)) ([b45568a](https://github.com/clevercanary/hca-atlas-tracker/commit/b45568a5c44c8be5ddb90c945dd96fe036dd2e8a))

## [1.53.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.52.0...v1.53.0) (2026-01-16)


### Features

* introduce component atlas versioning with partially-ledgered table ([#1043](https://github.com/clevercanary/hca-atlas-tracker/issues/1043)) ([#1067](https://github.com/clevercanary/hca-atlas-tracker/issues/1067)) ([a4917d8](https://github.com/clevercanary/hca-atlas-tracker/commit/a4917d831f14f6c39b9aad6bf2c9a66068b58af0))

## [1.52.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.51.0...v1.52.0) (2026-01-07)


### Features

* add `file_id` columns to component atlas and source dataset tables ([#1049](https://github.com/clevercanary/hca-atlas-tracker/issues/1049)) ([#1050](https://github.com/clevercanary/hca-atlas-tracker/issues/1050)) ([b6ff24f](https://github.com/clevercanary/hca-atlas-tracker/commit/b6ff24f4907879e5bf2aefefaabdd99a1f900534))


### Chores

* upgrade @databiosphere/findable-ui to the latest version ([#1051](https://github.com/clevercanary/hca-atlas-tracker/issues/1051)) ([#1061](https://github.com/clevercanary/hca-atlas-tracker/issues/1061)) ([ebb1f2d](https://github.com/clevercanary/hca-atlas-tracker/commit/ebb1f2d6303dee77921a2c454f35b51899fbf5b8))


### Code Refactoring

* use `file_id` to relate metadata entities to files ([#1056](https://github.com/clevercanary/hca-atlas-tracker/issues/1056)) ([#1059](https://github.com/clevercanary/hca-atlas-tracker/issues/1059)) ([9e600b8](https://github.com/clevercanary/hca-atlas-tracker/commit/9e600b827eb1986878ad84403ec1a68362926a1e))

## [1.51.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.50.0...v1.51.0) (2025-12-17)


### Features

* remove the 'oral' bionetwork ([#1036](https://github.com/clevercanary/hca-atlas-tracker/issues/1036)) ([#1038](https://github.com/clevercanary/hca-atlas-tracker/issues/1038)) ([09cd1da](https://github.com/clevercanary/hca-atlas-tracker/commit/09cd1da823165cacd36a2ecdb44599e0e6aaf3da))
* use array in atlases table to represent linked component atlases ([#1046](https://github.com/clevercanary/hca-atlas-tracker/issues/1046)) ([#1047](https://github.com/clevercanary/hca-atlas-tracker/issues/1047)) ([f7a635a](https://github.com/clevercanary/hca-atlas-tracker/commit/f7a635a652e35ed74d9a6002e8e3d6d0c46be044))


### Chores

* update findable-ui to latest version v46.1.3 ([#1037](https://github.com/clevercanary/hca-atlas-tracker/issues/1037)) ([#1039](https://github.com/clevercanary/hca-atlas-tracker/issues/1039)) ([1fadbc8](https://github.com/clevercanary/hca-atlas-tracker/commit/1fadbc899ac80ed36ca0067be84e256590c47bc7))


### Tests

* add missing fields to api/test source dataset and component atlas comparisons ([#1025](https://github.com/clevercanary/hca-atlas-tracker/issues/1025)) ([#1045](https://github.com/clevercanary/hca-atlas-tracker/issues/1045)) ([e99bf57](https://github.com/clevercanary/hca-atlas-tracker/commit/e99bf5747da69988623a64c91000de362b73d3a8))

## [1.50.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.49.0...v1.50.0) (2025-11-27)


### Features

* make a generic form component for viewcomponentatlas, atlasform and others ([#999](https://github.com/clevercanary/hca-atlas-tracker/issues/999)) ([#1029](https://github.com/clevercanary/hca-atlas-tracker/issues/1029)) ([4827475](https://github.com/clevercanary/hca-atlas-tracker/commit/4827475cb540f594edf896e9aa5fcac21aee2102))
* remove unused source dataset and component atlas fields ([#960](https://github.com/clevercanary/hca-atlas-tracker/issues/960)) ([#1024](https://github.com/clevercanary/hca-atlas-tracker/issues/1024)) ([31270e9](https://github.com/clevercanary/hca-atlas-tracker/commit/31270e9b08f9d5d49935c94e3589d822de1a5238))
* updates for oral and craniofacial network (add new network) ([#1026](https://github.com/clevercanary/hca-atlas-tracker/issues/1026)) ([#1027](https://github.com/clevercanary/hca-atlas-tracker/issues/1027)) ([114cc32](https://github.com/clevercanary/hca-atlas-tracker/commit/114cc322e7894cbff0d663a0fc5cd6f67ec720d1))


### Code Refactoring

* move linkedsourcedatasets to integrated object source datasets ([#1002](https://github.com/clevercanary/hca-atlas-tracker/issues/1002)) ([#1031](https://github.com/clevercanary/hca-atlas-tracker/issues/1031)) ([a4a0c1b](https://github.com/clevercanary/hca-atlas-tracker/commit/a4a0c1b34486340d9a62f4b856a5a653157b8eb7))
* move usefetchassociatedatlassourcedatasets to integrated object source datasets ([#1001](https://github.com/clevercanary/hca-atlas-tracker/issues/1001)) ([#1030](https://github.com/clevercanary/hca-atlas-tracker/issues/1030)) ([6567873](https://github.com/clevercanary/hca-atlas-tracker/commit/656787336eac9f9c026a8ef8d5fd988f12d8e707))
* move viewcomponentatlassourcedatasetsselection to integrated object sd ([#1004](https://github.com/clevercanary/hca-atlas-tracker/issues/1004)) ([b52af25](https://github.com/clevercanary/hca-atlas-tracker/commit/b52af251fee72348dad2b17685a7e13689d8e386))
* move viewcomponentatlassourcedatasetsselection to integrated object source datasets ([#1004](https://github.com/clevercanary/hca-atlas-tracker/issues/1004)) ([#1032](https://github.com/clevercanary/hca-atlas-tracker/issues/1032)) ([b52af25](https://github.com/clevercanary/hca-atlas-tracker/commit/b52af251fee72348dad2b17685a7e13689d8e386))

## [1.49.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.48.0...v1.49.0) (2025-11-21)


### Features

* add publication status field and corresponding bulk-edit api for source datasets ([#987](https://github.com/clevercanary/hca-atlas-tracker/issues/987)) ([#1008](https://github.com/clevercanary/hca-atlas-tracker/issues/1008)) ([3c4ff18](https://github.com/clevercanary/hca-atlas-tracker/commit/3c4ff1823b89d76e4b73013dc3151d46d5dfc779))
* add ui for bulk updating source dataset publication status (admin only) ([#988](https://github.com/clevercanary/hca-atlas-tracker/issues/988)) ([#1018](https://github.com/clevercanary/hca-atlas-tracker/issues/1018)) ([d4144b3](https://github.com/clevercanary/hca-atlas-tracker/commit/d4144b34f6705838834f7cfe663981e39d3af762))
* on source datasets tab only show the cap and hca validation summary info ([#1013](https://github.com/clevercanary/hca-atlas-tracker/issues/1013)) ([#1019](https://github.com/clevercanary/hca-atlas-tracker/issues/1019)) ([bdd1c0c](https://github.com/clevercanary/hca-atlas-tracker/commit/bdd1c0ca06b1e63d015e15828b21050f252cf181))
* remove obsolete apis ([#961](https://github.com/clevercanary/hca-atlas-tracker/issues/961)) ([#1017](https://github.com/clevercanary/hca-atlas-tracker/issues/1017)) ([8d6f68f](https://github.com/clevercanary/hca-atlas-tracker/commit/8d6f68f81d35beffe73afefb91f55068fa8d6b84))
* rename cap column on integrated objects and source datasets to cap url ([#1010](https://github.com/clevercanary/hca-atlas-tracker/issues/1010)) ([#1016](https://github.com/clevercanary/hca-atlas-tracker/issues/1016)) ([76ebe51](https://github.com/clevercanary/hca-atlas-tracker/commit/76ebe5152aadf0a35053b84b72b39286f7e0ff35))


### Bug Fixes

* don't reset metadata object contents when a file is updated ([#1012](https://github.com/clevercanary/hca-atlas-tracker/issues/1012)) ([#1014](https://github.com/clevercanary/hca-atlas-tracker/issues/1014)) ([8f69154](https://github.com/clevercanary/hca-atlas-tracker/commit/8f69154f75d0f7457156f2f7cb31accc62a666be))


### Chores

* update findable-ui to latest version v46.1.2 ([#1020](https://github.com/clevercanary/hca-atlas-tracker/issues/1020)) ([#1021](https://github.com/clevercanary/hca-atlas-tracker/issues/1021)) ([2630843](https://github.com/clevercanary/hca-atlas-tracker/commit/2630843382780bec6b6c879f2951c5916dca7dca))


### Code Refactoring

* move usefetchcomponentatlassourcedatasets to integrated object source datasets ([#1000](https://github.com/clevercanary/hca-atlas-tracker/issues/1000)) ([#1015](https://github.com/clevercanary/hca-atlas-tracker/issues/1015)) ([8726c5d](https://github.com/clevercanary/hca-atlas-tracker/commit/8726c5ddc566b93815d95aa92c3a93e46f75f4d7))

## [1.48.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.47.0...v1.48.0) (2025-11-19)


### Features

* add api-editable cap url field to integrated objects and source datasets ([#975](https://github.com/clevercanary/hca-atlas-tracker/issues/975)) ([#985](https://github.com/clevercanary/hca-atlas-tracker/issues/985)) ([d349e68](https://github.com/clevercanary/hca-atlas-tracker/commit/d349e681bab773b1c571d621ff81943f5d5d9042))
* allow source studies with linked source datasets to be deleted ([#962](https://github.com/clevercanary/hca-atlas-tracker/issues/962)) ([#991](https://github.com/clevercanary/hca-atlas-tracker/issues/991)) ([8aa813c](https://github.com/clevercanary/hca-atlas-tracker/commit/8aa813c0e108655b7b0721cea66da00b309603cd))
* alpha sort source study list picker ([#979](https://github.com/clevercanary/hca-atlas-tracker/issues/979)) ([#993](https://github.com/clevercanary/hca-atlas-tracker/issues/993)) ([a1ff9e9](https://github.com/clevercanary/hca-atlas-tracker/commit/a1ff9e967be5a5137e1847cd1ba02a260d56a1de))
* edit cap url on source datasets and integrated objects ([#976](https://github.com/clevercanary/hca-atlas-tracker/issues/976)) ([#992](https://github.com/clevercanary/hca-atlas-tracker/issues/992)) ([4fea959](https://github.com/clevercanary/hca-atlas-tracker/commit/4fea95973b2189cf91bf0ad7166b0ac70e0312a3))
* map `undefined` gene count to `null` in apis ([#982](https://github.com/clevercanary/hca-atlas-tracker/issues/982)) ([#983](https://github.com/clevercanary/hca-atlas-tracker/issues/983)) ([6aa4cdd](https://github.com/clevercanary/hca-atlas-tracker/commit/6aa4cdd841ad3f419d1ae409f0f7fc101caafcc2))
* move integrated object source datasets list to its own tab ([#972](https://github.com/clevercanary/hca-atlas-tracker/issues/972)) ([a79e02b](https://github.com/clevercanary/hca-atlas-tracker/commit/a79e02b8f05cc13556532b539e6710cc3ae11dac))
* remove cap from the 'source studies' tab ([#1007](https://github.com/clevercanary/hca-atlas-tracker/issues/1007)) ([#1009](https://github.com/clevercanary/hca-atlas-tracker/issues/1009)) ([138d824](https://github.com/clevercanary/hca-atlas-tracker/commit/138d82407c4befce17e3b545be7068fdf583d9bc))
* show link to cap dataset on integrated object and source dataset lists ([#994](https://github.com/clevercanary/hca-atlas-tracker/issues/994)) ([#998](https://github.com/clevercanary/hca-atlas-tracker/issues/998)) ([5b5e8d4](https://github.com/clevercanary/hca-atlas-tracker/commit/5b5e8d40c9fc8af45e297b2f8ee2b21e3e1f14db))
* updates to integrated object detail general information section ([#973](https://github.com/clevercanary/hca-atlas-tracker/issues/973)) ([#980](https://github.com/clevercanary/hca-atlas-tracker/issues/980)) ([fb92781](https://github.com/clevercanary/hca-atlas-tracker/commit/fb927817bf5431fbd00efebcac7e1961e4b29133))
* updates to source dataset 'overview' general info section ([#974](https://github.com/clevercanary/hca-atlas-tracker/issues/974)) ([76266ce](https://github.com/clevercanary/hca-atlas-tracker/commit/76266ceaa261661e5ed1a26fa049aa7ded50c83b))
* updates to source dataset 'overview' general information section ([#974](https://github.com/clevercanary/hca-atlas-tracker/issues/974)) ([#1006](https://github.com/clevercanary/hca-atlas-tracker/issues/1006)) ([76266ce](https://github.com/clevercanary/hca-atlas-tracker/commit/76266ceaa261661e5ed1a26fa049aa7ded50c83b))


### Bug Fixes

* require dataset urls for source dataset and integrated object cap urls ([#989](https://github.com/clevercanary/hca-atlas-tracker/issues/989)) ([#990](https://github.com/clevercanary/hca-atlas-tracker/issues/990)) ([62e3c83](https://github.com/clevercanary/hca-atlas-tracker/commit/62e3c83fccad36729d852a3bcb8459644d46940c))

## [1.47.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.46.0...v1.47.0) (2025-11-13)


### Features

* add api to set the source study of specified source datasets ([#970](https://github.com/clevercanary/hca-atlas-tracker/issues/970)) ([#977](https://github.com/clevercanary/hca-atlas-tracker/issues/977)) ([e773ca9](https://github.com/clevercanary/hca-atlas-tracker/commit/e773ca9d9a695c44edabcccb1e63954c52319644))
* link source dataset to source study ui ([#971](https://github.com/clevercanary/hca-atlas-tracker/issues/971)) ([#978](https://github.com/clevercanary/hca-atlas-tracker/issues/978)) ([0cbf0ba](https://github.com/clevercanary/hca-atlas-tracker/commit/0cbf0ba5bf711e0f0fbada817800069d29f003c3))
* return actual source dataset count from component atlas apis ([#965](https://github.com/clevercanary/hca-atlas-tracker/issues/965)) ([#968](https://github.com/clevercanary/hca-atlas-tracker/issues/968)) ([b3126ab](https://github.com/clevercanary/hca-atlas-tracker/commit/b3126ab4ea7057f30e050e7cc85ba434138b98d8))
* update and enable ui for linking source datasets to integrated objects ([#955](https://github.com/clevercanary/hca-atlas-tracker/issues/955)) ([#969](https://github.com/clevercanary/hca-atlas-tracker/issues/969)) ([761895e](https://github.com/clevercanary/hca-atlas-tracker/commit/761895ef7f8197b4bd39402ce375994b53b37e4c))
* use `hat.component_atlases` ids in integrated object apis ([#959](https://github.com/clevercanary/hca-atlas-tracker/issues/959)) ([#966](https://github.com/clevercanary/hca-atlas-tracker/issues/966)) ([d248127](https://github.com/clevercanary/hca-atlas-tracker/commit/d24812789a1e60c1821afa7cb74daec81e5a9ab6))

## [1.46.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.45.0...v1.46.0) (2025-11-04)


### Features

* add "uploaded at" column to atlas source dataset and integrated object lists ([#923](https://github.com/clevercanary/hca-atlas-tracker/issues/923)) ([#950](https://github.com/clevercanary/hca-atlas-tracker/issues/950)) ([bc882fb](https://github.com/clevercanary/hca-atlas-tracker/commit/bc882fb7c34d59660f6085746177959317be61a7))
* allow operations to complete even when refresh services are unavailable ([#889](https://github.com/clevercanary/hca-atlas-tracker/issues/889)) ([#957](https://github.com/clevercanary/hca-atlas-tracker/issues/957)) ([6e843f2](https://github.com/clevercanary/hca-atlas-tracker/commit/6e843f2df453b577637b7fcef00cc7645e3a3aca))
* save gene count and show in entity lists ([#953](https://github.com/clevercanary/hca-atlas-tracker/issues/953)) ([#958](https://github.com/clevercanary/hca-atlas-tracker/issues/958)) ([4ecf557](https://github.com/clevercanary/hca-atlas-tracker/commit/4ecf557a9b9afff889aa350692a9811dbb9bfa35))
* update 'atlases' columns ([#952](https://github.com/clevercanary/hca-atlas-tracker/issues/952)) ([#956](https://github.com/clevercanary/hca-atlas-tracker/issues/956)) ([b1e5642](https://github.com/clevercanary/hca-atlas-tracker/commit/b1e5642a2df1841d11d89bed2a7ac2b15705cbc4))


### Bug Fixes

* use correct column name for validation status in test file generator ([#963](https://github.com/clevercanary/hca-atlas-tracker/issues/963)) ([#964](https://github.com/clevercanary/hca-atlas-tracker/issues/964)) ([6c4d861](https://github.com/clevercanary/hca-atlas-tracker/commit/6c4d861ece743f0cb53e9d9eca8d3ba51be95b07))

## [1.45.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.44.0...v1.45.0) (2025-10-29)


### Features

* call hca validator 'hca' instead of hca schema in the list and detail tab ([#947](https://github.com/clevercanary/hca-atlas-tracker/issues/947)) ([#948](https://github.com/clevercanary/hca-atlas-tracker/issues/948)) ([3a9fb52](https://github.com/clevercanary/hca-atlas-tracker/commit/3a9fb525b8f875be96bdc1dcb1d05e93d86d8ac2))
* save and display hca schema validator results from dataset validator ([#944](https://github.com/clevercanary/hca-atlas-tracker/issues/944), [#945](https://github.com/clevercanary/hca-atlas-tracker/issues/945)) ([#946](https://github.com/clevercanary/hca-atlas-tracker/issues/946)) ([1375d5d](https://github.com/clevercanary/hca-atlas-tracker/commit/1375d5dc45fef4debe6040d276994c4eb6d4f6e4))
* save and display hca schema validator results from dataset validator ([#944](https://github.com/clevercanary/hca-atlas-tracker/issues/944)) ([1375d5d](https://github.com/clevercanary/hca-atlas-tracker/commit/1375d5dc45fef4debe6040d276994c4eb6d4f6e4))


### Bug Fixes

* don't save .keep files ([#935](https://github.com/clevercanary/hca-atlas-tracker/issues/935)) ([#941](https://github.com/clevercanary/hca-atlas-tracker/issues/941)) ([ac5e79b](https://github.com/clevercanary/hca-atlas-tracker/commit/ac5e79bc70eebbbee69c2da8bec7f8999db1d8af))


### Tests

* add a delay to attempt to resolve inconsistent validations update test ([#478](https://github.com/clevercanary/hca-atlas-tracker/issues/478)) ([#942](https://github.com/clevercanary/hca-atlas-tracker/issues/942)) ([1c69f2c](https://github.com/clevercanary/hca-atlas-tracker/commit/1c69f2c68c4da711d0021227a0b486d8c6ceeaf5))

## [1.44.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.43.0...v1.44.0) (2025-10-16)


### Features

* log additional information when saving results from dataset validator ([#936](https://github.com/clevercanary/hca-atlas-tracker/issues/936)) ([#937](https://github.com/clevercanary/hca-atlas-tracker/issues/937)) ([f63a4ae](https://github.com/clevercanary/hca-atlas-tracker/commit/f63a4aeac3c9809ca0190d4d9177a109149868ac))

## [1.43.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.42.0...v1.43.0) (2025-10-15)


### Features

* cap ingest status column on source datasets and integrated objects ([#909](https://github.com/clevercanary/hca-atlas-tracker/issues/909)) ([#933](https://github.com/clevercanary/hca-atlas-tracker/issues/933)) ([7a59513](https://github.com/clevercanary/hca-atlas-tracker/commit/7a595139d3648320c496cf032e30b31a24385dc8))

## [1.42.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.41.0...v1.42.0) (2025-10-13)


### Features

* archive and unarchive source datasets and integrated objects ui ([#922](https://github.com/clevercanary/hca-atlas-tracker/issues/922)) ([#930](https://github.com/clevercanary/hca-atlas-tracker/issues/930)) ([9f0e83f](https://github.com/clevercanary/hca-atlas-tracker/commit/9f0e83f0cfbb384c636b56ecb2c370775b829d7a))
* update and add apis to support interactions with file archiving ([#921](https://github.com/clevercanary/hca-atlas-tracker/issues/921)) ([#924](https://github.com/clevercanary/hca-atlas-tracker/issues/924)) ([84c1c90](https://github.com/clevercanary/hca-atlas-tracker/commit/84c1c907cf5d356c2f9815e5aad2a888e1d365ae))


### Chores

* update findable-ui to latest ([#908](https://github.com/clevercanary/hca-atlas-tracker/issues/908)) ([#912](https://github.com/clevercanary/hca-atlas-tracker/issues/912)) ([adfef39](https://github.com/clevercanary/hca-atlas-tracker/commit/adfef391d6a56069ad6ed475de30c8d66edb002c))

## [1.41.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.40.0...v1.41.0) (2025-10-08)


### Features

* increase the session inactivity timeout to 1 hour ([#472](https://github.com/clevercanary/hca-atlas-tracker/issues/472)) ([#925](https://github.com/clevercanary/hca-atlas-tracker/issues/925)) ([5bab748](https://github.com/clevercanary/hca-atlas-tracker/commit/5bab748fb7b8bb7aa64bf8f6d49f29ccefda360a))


### Bug Fixes

* reduce page size used for hca api to 75 ([#927](https://github.com/clevercanary/hca-atlas-tracker/issues/927)) ([#928](https://github.com/clevercanary/hca-atlas-tracker/issues/928)) ([89f3e3a](https://github.com/clevercanary/hca-atlas-tracker/commit/89f3e3aaa4a4d61320b40c6feafb753c06cd765c))

## [1.40.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.39.0...v1.40.0) (2025-10-06)


### Features

* add archived/non-archived status to files ([#919](https://github.com/clevercanary/hca-atlas-tracker/issues/919)) ([#920](https://github.com/clevercanary/hca-atlas-tracker/issues/920)) ([b64de9c](https://github.com/clevercanary/hca-atlas-tracker/commit/b64de9c83711edd592d6530a379a03edb46fe439))


### Code Refactoring

* separate source dataset retrieval queries into data layer with less duplication ([#916](https://github.com/clevercanary/hca-atlas-tracker/issues/916)) ([#917](https://github.com/clevercanary/hca-atlas-tracker/issues/917)) ([3cfa846](https://github.com/clevercanary/hca-atlas-tracker/commit/3cfa846cb6931035f78f6b4ac2a9da4c11adfda6))

## [1.39.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.38.0...v1.39.0) (2025-10-03)


### Features

* add file name to file download dialog ([#901](https://github.com/clevercanary/hca-atlas-tracker/issues/901)) ([#902](https://github.com/clevercanary/hca-atlas-tracker/issues/902)) ([20f32cb](https://github.com/clevercanary/hca-atlas-tracker/commit/20f32cb51134452124f5e0e65166e6d2e934e247))
* save cellxgene results in validation results and summary ([#906](https://github.com/clevercanary/hca-atlas-tracker/issues/906)) ([#914](https://github.com/clevercanary/hca-atlas-tracker/issues/914)) ([ecfcd49](https://github.com/clevercanary/hca-atlas-tracker/commit/ecfcd496715a90815771578bd44a0facabe81f9b))
* show cellxgene validation status in the source dataset and integrated object lists ([#911](https://github.com/clevercanary/hca-atlas-tracker/issues/911)) ([#915](https://github.com/clevercanary/hca-atlas-tracker/issues/915)) ([5662916](https://github.com/clevercanary/hca-atlas-tracker/commit/566291684fb67c83f2846071be65d4ca68f642f5))

## [1.38.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.37.0...v1.38.0) (2025-09-29)


### Features

* add api to get a presigned download url for a file ([#873](https://github.com/clevercanary/hca-atlas-tracker/issues/873)) ([#891](https://github.com/clevercanary/hca-atlas-tracker/issues/891)) ([c6424c5](https://github.com/clevercanary/hca-atlas-tracker/commit/c6424c5407eeea236dc125cd670e236b6df20e76))
* copy pre-signed url ([#867](https://github.com/clevercanary/hca-atlas-tracker/issues/867)) ([#893](https://github.com/clevercanary/hca-atlas-tracker/issues/893)) ([0bf3469](https://github.com/clevercanary/hca-atlas-tracker/commit/0bf3469a6c1a0397e31c852bad2aa835e8ded68a))
* download file ([#868](https://github.com/clevercanary/hca-atlas-tracker/issues/868)) ([#894](https://github.com/clevercanary/hca-atlas-tracker/issues/894)) ([453a239](https://github.com/clevercanary/hca-atlas-tracker/commit/453a239be430805c8e770950d74d6046699819a3))
* include filename in content-disposition header for presigned download urls ([#895](https://github.com/clevercanary/hca-atlas-tracker/issues/895)) ([#896](https://github.com/clevercanary/hca-atlas-tracker/issues/896)) ([9bd40f5](https://github.com/clevercanary/hca-atlas-tracker/commit/9bd40f50adfb2307a39cf07c4a7cb2feb104d555))
* link validation summary in tables to validation detail pages ([#899](https://github.com/clevercanary/hca-atlas-tracker/issues/899)) ([#900](https://github.com/clevercanary/hca-atlas-tracker/issues/900)) ([64a6a5e](https://github.com/clevercanary/hca-atlas-tracker/commit/64a6a5ed2b0731799556e5a350bb6aebb299c309))
* update source dataset list to be like integrated object list for title and file name ([#897](https://github.com/clevercanary/hca-atlas-tracker/issues/897)) ([#898](https://github.com/clevercanary/hca-atlas-tracker/issues/898)) ([b44c61a](https://github.com/clevercanary/hca-atlas-tracker/commit/b44c61aa5d2aefa29e475e83d01ce3e44f7c6a38))


### Bug Fixes

* fix select drop down shadow ([#851](https://github.com/clevercanary/hca-atlas-tracker/issues/851)) ([#890](https://github.com/clevercanary/hca-atlas-tracker/issues/890)) ([11589e8](https://github.com/clevercanary/hca-atlas-tracker/commit/11589e857edff4d0167d4f6142a938412d4202e8))

## [1.37.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.36.0...v1.37.0) (2025-09-26)


### Features

* add validation summary to source dataset and integrated object tables ([#874](https://github.com/clevercanary/hca-atlas-tracker/issues/874)) ([#886](https://github.com/clevercanary/hca-atlas-tracker/issues/886)) ([cb2da6e](https://github.com/clevercanary/hca-atlas-tracker/commit/cb2da6e988615dc91481af006a73dbb3fff50dc2))
* include validation reports when generating validation results for local development ([#884](https://github.com/clevercanary/hca-atlas-tracker/issues/884)) ([#885](https://github.com/clevercanary/hca-atlas-tracker/issues/885)) ([e3750fb](https://github.com/clevercanary/hca-atlas-tracker/commit/e3750fb6a566d2ed798388f97bee16acbdd64112))
* return validation reports from atlas source dataset and component atlas detail apis ([#864](https://github.com/clevercanary/hca-atlas-tracker/issues/864)) ([#887](https://github.com/clevercanary/hca-atlas-tracker/issues/887)) ([0a3ab8b](https://github.com/clevercanary/hca-atlas-tracker/commit/0a3ab8b99b8396669259ac112f69a1ebae8a2778))
* return validation summary from source dataset and integrated object apis ([#863](https://github.com/clevercanary/hca-atlas-tracker/issues/863)) ([#880](https://github.com/clevercanary/hca-atlas-tracker/issues/880)) ([07ead26](https://github.com/clevercanary/hca-atlas-tracker/commit/07ead264ba6355e6b0e7795271d2733356694ef1))
* show validation details on source dataset and integrated object detail pages ([#875](https://github.com/clevercanary/hca-atlas-tracker/issues/875)) ([#888](https://github.com/clevercanary/hca-atlas-tracker/issues/888)) ([9c02b20](https://github.com/clevercanary/hca-atlas-tracker/commit/9c02b201c6f0c809bdc8845940029454ba325e24))


### Tests

* hide console messages in validate all files api test ([#882](https://github.com/clevercanary/hca-atlas-tracker/issues/882)) ([#883](https://github.com/clevercanary/hca-atlas-tracker/issues/883)) ([7527365](https://github.com/clevercanary/hca-atlas-tracker/commit/75273652811e8666730928cd0dbe58cbf62c2c29))

## [1.36.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.35.0...v1.36.0) (2025-09-24)


### Features

* log invalid json from sns messages ([#876](https://github.com/clevercanary/hca-atlas-tracker/issues/876)) ([#878](https://github.com/clevercanary/hca-atlas-tracker/issues/878)) ([446fc1e](https://github.com/clevercanary/hca-atlas-tracker/commit/446fc1e728ccf7da2000bba5379cc2006ffc9cd3))
* save cap validation report and validation summary to files table ([#862](https://github.com/clevercanary/hca-atlas-tracker/issues/862)) ([#877](https://github.com/clevercanary/hca-atlas-tracker/issues/877)) ([33365c3](https://github.com/clevercanary/hca-atlas-tracker/commit/33365c3a402da9ecab6435b0c6739ac9d4358de9))

## [1.35.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.34.0...v1.35.0) (2025-09-21)


### Features

* add api and interface for starting validation of all files ([#858](https://github.com/clevercanary/hca-atlas-tracker/issues/858)) ([#860](https://github.com/clevercanary/hca-atlas-tracker/issues/860)) ([514a3b0](https://github.com/clevercanary/hca-atlas-tracker/commit/514a3b06feea5d7e89519fde0fdaefc841e0c6bd))

## [1.34.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.33.0...v1.34.0) (2025-09-19)


### Features

* update process of starting file validation and of handling of validation status ([#847](https://github.com/clevercanary/hca-atlas-tracker/issues/847)) ([#856](https://github.com/clevercanary/hca-atlas-tracker/issues/856)) ([5d046d9](https://github.com/clevercanary/hca-atlas-tracker/commit/5d046d956aa1f7a1aa08dcd2370edad5adcc1644))


### Bug Fixes

* fix fallback message for empty integration objects and other similar pages ([#774](https://github.com/clevercanary/hca-atlas-tracker/issues/774)) ([#854](https://github.com/clevercanary/hca-atlas-tracker/issues/854)) ([a91a871](https://github.com/clevercanary/hca-atlas-tracker/commit/a91a8715d9f810802da65c2d4f222d0bf12d0288))
* make atlas source dataset and metadata pages visible to stakeholders ([#857](https://github.com/clevercanary/hca-atlas-tracker/issues/857)) ([#859](https://github.com/clevercanary/hca-atlas-tracker/issues/859)) ([234d497](https://github.com/clevercanary/hca-atlas-tracker/commit/234d4977f449035657e762762baf05e84b04d02a))

## [1.33.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.32.0...v1.33.0) (2025-09-18)


### Features

* add api and database column for setting reprocessed status of source datasets ([#842](https://github.com/clevercanary/hca-atlas-tracker/issues/842)) ([#850](https://github.com/clevercanary/hca-atlas-tracker/issues/850)) ([222b112](https://github.com/clevercanary/hca-atlas-tracker/commit/222b11220bbcccf920aad5e78797877f7b86f22f))
* front end for setting "reprocessed status" on source datasets ([#843](https://github.com/clevercanary/hca-atlas-tracker/issues/843)) ([#853](https://github.com/clevercanary/hca-atlas-tracker/issues/853)) ([f0e2522](https://github.com/clevercanary/hca-atlas-tracker/commit/f0e2522097def08a3641f8a160d18502b5283aad))

## [1.32.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.31.0...v1.32.0) (2025-09-17)


### Features

* start validation job when a file is added or updated ([#839](https://github.com/clevercanary/hca-atlas-tracker/issues/839)) ([#846](https://github.com/clevercanary/hca-atlas-tracker/issues/846)) ([c25c3ac](https://github.com/clevercanary/hca-atlas-tracker/commit/c25c3acbe532e9d9d4de6b54305288bff824b62e))

## [1.31.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.30.0...v1.31.0) (2025-09-16)


### Features

* handle validation result sns messages ([#803](https://github.com/clevercanary/hca-atlas-tracker/issues/803)) ([#830](https://github.com/clevercanary/hca-atlas-tracker/issues/830)) ([d0f79fd](https://github.com/clevercanary/hca-atlas-tracker/commit/d0f79fd49c20b74de43dd31b28c23db4c94e13b6))
* use dataset info from files for source dataset api responses ([#832](https://github.com/clevercanary/hca-atlas-tracker/issues/832)) ([#836](https://github.com/clevercanary/hca-atlas-tracker/issues/836)) ([c0a510b](https://github.com/clevercanary/hca-atlas-tracker/commit/c0a510bc362cd2f93dcd3cbaef06150c615378f0))
* use metadata from files in component atlas api responses ([#837](https://github.com/clevercanary/hca-atlas-tracker/issues/837)) ([#841](https://github.com/clevercanary/hca-atlas-tracker/issues/841)) ([6d4e3fa](https://github.com/clevercanary/hca-atlas-tracker/commit/6d4e3fa6b1feef948b81df58af9686834f834e47))


### Bug Fixes

* use latest file version where unspecified for source dataset and integrated object apis ([#840](https://github.com/clevercanary/hca-atlas-tracker/issues/840)) ([#844](https://github.com/clevercanary/hca-atlas-tracker/issues/844)) ([ff09c8d](https://github.com/clevercanary/hca-atlas-tracker/commit/ff09c8d5c1193f60df7c1303f266aeaebddea212))


### Chores

* **batch:** add validator batch submit service and tests ([#834](https://github.com/clevercanary/hca-atlas-tracker/issues/834)) ([#838](https://github.com/clevercanary/hca-atlas-tracker/issues/838)) ([1e2652e](https://github.com/clevercanary/hca-atlas-tracker/commit/1e2652eda053a52b79bad5eff7feb0044c28a7e9))

## [1.30.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.29.0...v1.30.0) (2025-09-11)


### Features

* provide a "no metadata entry sheets" message when there are no entry sheets ([#757](https://github.com/clevercanary/hca-atlas-tracker/issues/757)) ([#824](https://github.com/clevercanary/hca-atlas-tracker/issues/824)) ([80a34b0](https://github.com/clevercanary/hca-atlas-tracker/commit/80a34b039ce2fe6e8751be88f9c9ffba010f76bb))
* provide a proper "no integrated objects" message for the atlas integrated objects ([#820](https://github.com/clevercanary/hca-atlas-tracker/issues/820)) ([#826](https://github.com/clevercanary/hca-atlas-tracker/issues/826)) ([f7a9988](https://github.com/clevercanary/hca-atlas-tracker/commit/f7a99887ef5cdf3ca2148c2015a6d9c69f9a8771))
* remove cellxgene collections count from atlases list ([#821](https://github.com/clevercanary/hca-atlas-tracker/issues/821)) ([#827](https://github.com/clevercanary/hca-atlas-tracker/issues/827)) ([7494b0c](https://github.com/clevercanary/hca-atlas-tracker/commit/7494b0cd210ac89a146a1391297be75625d4402f))
* remove the cellxgene column form the source studies page ([#822](https://github.com/clevercanary/hca-atlas-tracker/issues/822)) ([#828](https://github.com/clevercanary/hca-atlas-tracker/issues/828)) ([62689e9](https://github.com/clevercanary/hca-atlas-tracker/commit/62689e9ed66ed26d8e8d9bf262205500d91738eb))
* update banner help text for key entities ([#819](https://github.com/clevercanary/hca-atlas-tracker/issues/819)) ([#823](https://github.com/clevercanary/hca-atlas-tracker/issues/823)) ([b9c6c68](https://github.com/clevercanary/hca-atlas-tracker/commit/b9c6c68e08e607e671d5f99423e346e10e34bb65))
* update metadata correctness 'no entry sheets' to use tableplaceholder component ([#758](https://github.com/clevercanary/hca-atlas-tracker/issues/758)) ([#825](https://github.com/clevercanary/hca-atlas-tracker/issues/825)) ([90a78b2](https://github.com/clevercanary/hca-atlas-tracker/commit/90a78b294dfc0ca0bb8f9aad2ef066de47a200fa))

## [1.29.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.28.0...v1.29.0) (2025-09-10)


### Features

* source dataset column tweaks ([#815](https://github.com/clevercanary/hca-atlas-tracker/issues/815)) ([#817](https://github.com/clevercanary/hca-atlas-tracker/issues/817)) ([3190b94](https://github.com/clevercanary/hca-atlas-tracker/commit/3190b94eef8f70c654951d4a0f376e00ff96c723))

## [1.28.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.27.0...v1.28.0) (2025-09-10)


### Features

* add file fields to source source datasets ([#812](https://github.com/clevercanary/hca-atlas-tracker/issues/812)) ([#816](https://github.com/clevercanary/hca-atlas-tracker/issues/816)) ([6abdb72](https://github.com/clevercanary/hca-atlas-tracker/commit/6abdb725422451b44084ebd350f9138041d1850d))
* add file name, size, and validation status to source dataset api responses ([#812](https://github.com/clevercanary/hca-atlas-tracker/issues/812)) ([#813](https://github.com/clevercanary/hca-atlas-tracker/issues/813)) ([bac8769](https://github.com/clevercanary/hca-atlas-tracker/commit/bac8769ddb78061d68c69f6e5dff13498e009397))

## [1.27.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.26.0...v1.27.0) (2025-09-09)


### Features

* add api to accept SNS notifications of S3 file added ([#736](https://github.com/clevercanary/hca-atlas-tracker/issues/736)) ([#737](https://github.com/clevercanary/hca-atlas-tracker/issues/737)) ([83bec66](https://github.com/clevercanary/hca-atlas-tracker/commit/83bec663ad34bfa63ecbf7ec4ee96b8083816a6d))
* add back source datasets tab to atlas ([#794](https://github.com/clevercanary/hca-atlas-tracker/issues/794)) ([#799](https://github.com/clevercanary/hca-atlas-tracker/issues/799)) ([2b898bc](https://github.com/clevercanary/hca-atlas-tracker/commit/2b898bc2d57bb266619c3dcb38cb814bdaa9f37f))
* add page to sync files from s3 ([#801](https://github.com/clevercanary/hca-atlas-tracker/issues/801)) ([#804](https://github.com/clevercanary/hca-atlas-tracker/issues/804)) ([b93cb72](https://github.com/clevercanary/hca-atlas-tracker/commit/b93cb72213bd202399f48f9d85888d8469960b1b))
* add script to generate fake files in the database ([#772](https://github.com/clevercanary/hca-atlas-tracker/issues/772)) ([#776](https://github.com/clevercanary/hca-atlas-tracker/issues/776)) ([490a59a](https://github.com/clevercanary/hca-atlas-tracker/commit/490a59adb335dfcee131b4fd5de687dee639e23f))
* allow the integrated objects list to take up the full width of the page ([#760](https://github.com/clevercanary/hca-atlas-tracker/issues/760)) ([#777](https://github.com/clevercanary/hca-atlas-tracker/issues/777)) ([cb2bb46](https://github.com/clevercanary/hca-atlas-tracker/commit/cb2bb461b7bd055316149749a3c4f6d41e64381a))
* derive integrated object get api responses from files ([#753](https://github.com/clevercanary/hca-atlas-tracker/issues/753)) ([#766](https://github.com/clevercanary/hca-atlas-tracker/issues/766)) ([8255897](https://github.com/clevercanary/hca-atlas-tracker/commit/8255897c19e82b76805e8440a622bb64a7c3e620))
* don't do automatic creation or updating of cellxgene source datasets ([#802](https://github.com/clevercanary/hca-atlas-tracker/issues/802)) ([#806](https://github.com/clevercanary/hca-atlas-tracker/issues/806)) ([76fe2ce](https://github.com/clevercanary/hca-atlas-tracker/commit/76fe2ce7dab5544d34481251d10f9fe2a03304cc))
* don't load cellxgene dataset list ([#808](https://github.com/clevercanary/hca-atlas-tracker/issues/808)) ([#811](https://github.com/clevercanary/hca-atlas-tracker/issues/811)) ([0cae6d0](https://github.com/clevercanary/hca-atlas-tracker/commit/0cae6d0ff5e86e7313097c93f2d36fefa255cd2e))
* Immediate file visibility for new integrated objects  ([#781](https://github.com/clevercanary/hca-atlas-tracker/issues/781)) ([#782](https://github.com/clevercanary/hca-atlas-tracker/issues/782)) ([b929f10](https://github.com/clevercanary/hca-atlas-tracker/commit/b929f10ffd0f54646db95b96b5f8b22a06075909))
* make the title not editable on the integrated object detail page general Info section ([#755](https://github.com/clevercanary/hca-atlas-tracker/issues/755)) ([#773](https://github.com/clevercanary/hca-atlas-tracker/issues/773)) ([a2b2626](https://github.com/clevercanary/hca-atlas-tracker/commit/a2b2626b00b6e2a88a5c507e3ce0491427c9ac9d))
* migrate text references to 'integrated object' throughout the site ([#770](https://github.com/clevercanary/hca-atlas-tracker/issues/770)) ([#778](https://github.com/clevercanary/hca-atlas-tracker/issues/778)) ([070b683](https://github.com/clevercanary/hca-atlas-tracker/commit/070b683e0497f377168dd63cb461a25ff69a8510))
* move the path of integrated objects to atlases/{atlas_id}/integrated-objects ([#751](https://github.com/clevercanary/hca-atlas-tracker/issues/751)) ([#764](https://github.com/clevercanary/hca-atlas-tracker/issues/764)) ([64fae44](https://github.com/clevercanary/hca-atlas-tracker/commit/64fae44ea476e67deca78e441ccdc9f0fb2d4091))
* remove 'createintegrated object' page and related code ([#763](https://github.com/clevercanary/hca-atlas-tracker/issues/763)) ([#768](https://github.com/clevercanary/hca-atlas-tracker/issues/768)) ([fffea54](https://github.com/clevercanary/hca-atlas-tracker/commit/fffea548a4111d7fa645591683ca397d87bd73fb))
* remove 'delete integrated object' ui and rel fns in the front end ([#767](https://github.com/clevercanary/hca-atlas-tracker/issues/767)) ([#769](https://github.com/clevercanary/hca-atlas-tracker/issues/769)) ([4597572](https://github.com/clevercanary/hca-atlas-tracker/commit/4597572c7b307a5be720fcddcb186da9aba4afec))
* remove "used in atlas" and other columns from atlas source study / source datasets ([#800](https://github.com/clevercanary/hca-atlas-tracker/issues/800)) ([#805](https://github.com/clevercanary/hca-atlas-tracker/issues/805)) ([46c9e2f](https://github.com/clevercanary/hca-atlas-tracker/commit/46c9e2f235416df97b066e068a602f4997faa608))
* remove soon-obsolete write apis for integrated objects ([#750](https://github.com/clevercanary/hca-atlas-tracker/issues/750)) ([#756](https://github.com/clevercanary/hca-atlas-tracker/issues/756)) ([f7546cf](https://github.com/clevercanary/hca-atlas-tracker/commit/f7546cf728179e52212ecf03e592ebe29a724ec2))
* remove the 'add integration object' button from the component atlases page ([#749](https://github.com/clevercanary/hca-atlas-tracker/issues/749)) ([#762](https://github.com/clevercanary/hca-atlas-tracker/issues/762)) ([fd45cb0](https://github.com/clevercanary/hca-atlas-tracker/commit/fd45cb023f9c33b03b16c9c83d50ca0ec6d5f1a1))
* rename datasets used to datasets on alas source studies ([#795](https://github.com/clevercanary/hca-atlas-tracker/issues/795)) ([#796](https://github.com/clevercanary/hca-atlas-tracker/issues/796)) ([9476de9](https://github.com/clevercanary/hca-atlas-tracker/commit/9476de9b3b1cc318eaea342d1b3ce340271a77cb))
* rename tab to 'integrated objects' (instead of integration objects) ([#752](https://github.com/clevercanary/hca-atlas-tracker/issues/752)) ([#765](https://github.com/clevercanary/hca-atlas-tracker/issues/765)) ([e9b3857](https://github.com/clevercanary/hca-atlas-tracker/commit/e9b38577882688ded12426fb7d3223758f8f57f5))
* update integrated object list columns to include file and status information ([#754](https://github.com/clevercanary/hca-atlas-tracker/issues/754)) ([#779](https://github.com/clevercanary/hca-atlas-tracker/issues/779)) ([7909c7e](https://github.com/clevercanary/hca-atlas-tracker/commit/7909c7ec1534a8db8903582cba568b98724dc97e))
* update the general info section on the integrated object detail page ([#771](https://github.com/clevercanary/hca-atlas-tracker/issues/771)) ([#780](https://github.com/clevercanary/hca-atlas-tracker/issues/780)) ([5a5f48e](https://github.com/clevercanary/hca-atlas-tracker/commit/5a5f48e05b053bcc052f01c8306735dc2b80405a))


### Bug Fixes

* use schemas for aws types ([#784](https://github.com/clevercanary/hca-atlas-tracker/issues/784)) ([#810](https://github.com/clevercanary/hca-atlas-tracker/issues/810)) ([cc53bcc](https://github.com/clevercanary/hca-atlas-tracker/commit/cc53bccc69ec93d65d440833993f9635d5f42df4))


### Tests

* add separate function to cover broadened `withConsoleErrorHiding` behavior ([#786](https://github.com/clevercanary/hca-atlas-tracker/issues/786), [#787](https://github.com/clevercanary/hca-atlas-tracker/issues/787)) ([#788](https://github.com/clevercanary/hca-atlas-tracker/issues/788)) ([a940b43](https://github.com/clevercanary/hca-atlas-tracker/commit/a940b433d153b2ab1071b251b130d727ab1ede7e))

## [1.26.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.25.0...v1.26.0) (2025-08-13)


### Features

* add api to get heatmap data ([#728](https://github.com/clevercanary/hca-atlas-tracker/issues/728)) ([#738](https://github.com/clevercanary/hca-atlas-tracker/issues/738)) ([1d1b9d8](https://github.com/clevercanary/hca-atlas-tracker/commit/1d1b9d89d95040c53c5174bd1d6b6aaf19ce4a2c))
* metadata completeness heatmap ([#729](https://github.com/clevercanary/hca-atlas-tracker/issues/729)) ([#739](https://github.com/clevercanary/hca-atlas-tracker/issues/739)) ([7804f4d](https://github.com/clevercanary/hca-atlas-tracker/commit/7804f4d59748e66867632650493f405ee581c291))


### Chores

* update cellxgene files info ([#740](https://github.com/clevercanary/hca-atlas-tracker/issues/740)) ([#744](https://github.com/clevercanary/hca-atlas-tracker/issues/744)) ([7dd79d8](https://github.com/clevercanary/hca-atlas-tracker/commit/7dd79d8cb41a41a10f288106ba6938851cff813b))

## [1.25.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.24.0...v1.25.0) (2025-08-04)


### Features

* validation report - link column name to data dictionary ([#723](https://github.com/clevercanary/hca-atlas-tracker/issues/723)) ([#730](https://github.com/clevercanary/hca-atlas-tracker/issues/730)) ([bac81d2](https://github.com/clevercanary/hca-atlas-tracker/commit/bac81d2a1e77965d559fdf4b1a80e0156778a76d))


### Bug Fixes

* update metadata report link to data dictionary tier 1 ([#732](https://github.com/clevercanary/hca-atlas-tracker/issues/732)) ([#735](https://github.com/clevercanary/hca-atlas-tracker/issues/735)) ([b02e7f6](https://github.com/clevercanary/hca-atlas-tracker/commit/b02e7f6105e1b2ca00c1af4c3b54f1ab70433f8b))


### Chores

* update findable-ui to latest verion v41.2.0 ([#733](https://github.com/clevercanary/hca-atlas-tracker/issues/733)) ([#734](https://github.com/clevercanary/hca-atlas-tracker/issues/734)) ([05390cb](https://github.com/clevercanary/hca-atlas-tracker/commit/05390cb5c4ce8396a83b1616ebc9f867e85446f9))

## [1.24.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.23.0...v1.24.0) (2025-07-23)


### Features

* add stats to metadata validation report page ([#721](https://github.com/clevercanary/hca-atlas-tracker/issues/721)) ([#726](https://github.com/clevercanary/hca-atlas-tracker/issues/726)) ([5db618e](https://github.com/clevercanary/hca-atlas-tracker/commit/5db618ed61841b26e861584963bb5ab3261305c7))

## [1.23.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.22.0...v1.23.0) (2025-07-22)


### Features

* update metadata entry sheet validation report ([#720](https://github.com/clevercanary/hca-atlas-tracker/issues/720)) ([#724](https://github.com/clevercanary/hca-atlas-tracker/issues/724)) ([09846f7](https://github.com/clevercanary/hca-atlas-tracker/commit/09846f7e82d86dcf005774ac24436f0c21ff475e))

## [1.22.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.21.0...v1.22.0) (2025-07-21)


### Features

* delete validations for removed entry sheets and use ids instead of urls ([#716](https://github.com/clevercanary/hca-atlas-tracker/issues/716)) ([#718](https://github.com/clevercanary/hca-atlas-tracker/issues/718)) ([4a932af](https://github.com/clevercanary/hca-atlas-tracker/commit/4a932af5c86b8bc0c697b77bc2e806b72b2f7bee))


### Chores

* update findable-ui to latest v38.2.0 ([#692](https://github.com/clevercanary/hca-atlas-tracker/issues/692)) ([#703](https://github.com/clevercanary/hca-atlas-tracker/issues/703)) ([5f2a5c6](https://github.com/clevercanary/hca-atlas-tracker/commit/5f2a5c66c50e919f8c01548b6532951ff2684fb0))

## [1.21.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.20.1...v1.21.0) (2025-07-17)


### Features

* add sync button to entry sheet validation view ([#713](https://github.com/clevercanary/hca-atlas-tracker/issues/713)) ([#714](https://github.com/clevercanary/hca-atlas-tracker/issues/714)) ([3e82cb8](https://github.com/clevercanary/hca-atlas-tracker/commit/3e82cb8202bff9925b6d2783e358120b06c1c7d0))

## [1.20.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.20.0...v1.20.1) (2025-07-17)


### Bug Fixes

* delete associated entry sheet validations when source study is deleted ([#705](https://github.com/clevercanary/hca-atlas-tracker/issues/705)) ([#710](https://github.com/clevercanary/hca-atlas-tracker/issues/710)) ([456028f](https://github.com/clevercanary/hca-atlas-tracker/commit/456028ff5d4c266697a5878579a4911b6788c589))

## [1.20.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.19.0...v1.20.0) (2025-07-11)


### Features

* add cell value to entry sheet validation report ([#691](https://github.com/clevercanary/hca-atlas-tracker/issues/691)) ([#702](https://github.com/clevercanary/hca-atlas-tracker/issues/702)) ([ed53cb8](https://github.com/clevercanary/hca-atlas-tracker/commit/ed53cb82e38ef9d7c22c80a41e68842450bbe293))
* move sync metadata entry sheets button to the metadata entry sheets tab ([#696](https://github.com/clevercanary/hca-atlas-tracker/issues/696)) ([#701](https://github.com/clevercanary/hca-atlas-tracker/issues/701)) ([37030f5](https://github.com/clevercanary/hca-atlas-tracker/commit/37030f515ddc5d9107267a3ce9f9f50b73e0d68c))


### Bug Fixes

* show sheet related errors on error detail page ([#697](https://github.com/clevercanary/hca-atlas-tracker/issues/697)) ([#699](https://github.com/clevercanary/hca-atlas-tracker/issues/699)) ([d1a217e](https://github.com/clevercanary/hca-atlas-tracker/commit/d1a217e9f7f8955c95aa12d16ce86af0a5594ed5))

## [1.19.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.18.0...v1.19.0) (2025-07-09)


### Features

* add alert to metadata entry sheets ([#683](https://github.com/clevercanary/hca-atlas-tracker/issues/683)) ([#685](https://github.com/clevercanary/hca-atlas-tracker/issues/685)) ([07f6393](https://github.com/clevercanary/hca-atlas-tracker/commit/07f639358fa92aa4714438f93d2d380aebdff7c1))
* add api and placeholder button to fetch and save entry sheet validations ([#655](https://github.com/clevercanary/hca-atlas-tracker/issues/655)) ([#662](https://github.com/clevercanary/hca-atlas-tracker/issues/662)) ([f7b0212](https://github.com/clevercanary/hca-atlas-tracker/commit/f7b0212ce6c9a4d3ef26d6d23107bbe0c4839bf1))
* add api to get a full individual entry sheet validation ([#658](https://github.com/clevercanary/hca-atlas-tracker/issues/658)) ([#665](https://github.com/clevercanary/hca-atlas-tracker/issues/665)) ([e1a62d0](https://github.com/clevercanary/hca-atlas-tracker/commit/e1a62d03160e62ef9b18acdb86dd74649ecffdda))
* add api to get entry sheet validations of an atlas ([#656](https://github.com/clevercanary/hca-atlas-tracker/issues/656)) ([#664](https://github.com/clevercanary/hca-atlas-tracker/issues/664)) ([e695847](https://github.com/clevercanary/hca-atlas-tracker/commit/e695847ced9a5c1bfa7ce84748042e38aebd3c31))
* add api to update an individual entry sheet validation ([#686](https://github.com/clevercanary/hca-atlas-tracker/issues/686)) ([#688](https://github.com/clevercanary/hca-atlas-tracker/issues/688)) ([f2c5308](https://github.com/clevercanary/hca-atlas-tracker/commit/f2c5308e30db87d862375c457db432a1ca2dbe22))
* add count to metadata entry sheet tab ([#676](https://github.com/clevercanary/hca-atlas-tracker/issues/676)) ([#680](https://github.com/clevercanary/hca-atlas-tracker/issues/680)) ([18eb318](https://github.com/clevercanary/hca-atlas-tracker/commit/18eb3183c61ace79997c8375409156611465d3c4))
* add prod lambda url ([#693](https://github.com/clevercanary/hca-atlas-tracker/issues/693)) ([#694](https://github.com/clevercanary/hca-atlas-tracker/issues/694)) ([5e627e1](https://github.com/clevercanary/hca-atlas-tracker/commit/5e627e14d041e1ca53c5fead1701e88f3b5146bb))
* add source study publication strings to entry sheet validations returned from apis ([#666](https://github.com/clevercanary/hca-atlas-tracker/issues/666)) ([#667](https://github.com/clevercanary/hca-atlas-tracker/issues/667)) ([2aa5be5](https://github.com/clevercanary/hca-atlas-tracker/commit/2aa5be57e3e83bdd9bbf05822d82189fa7e1c081))
* add summary to metadata entry sheets ([#682](https://github.com/clevercanary/hca-atlas-tracker/issues/682)) ([#684](https://github.com/clevercanary/hca-atlas-tracker/issues/684)) ([47bded5](https://github.com/clevercanary/hca-atlas-tracker/commit/47bded5431de19ca6446c3d149af3f7f44757a4a))
* create validation report ui ([#659](https://github.com/clevercanary/hca-atlas-tracker/issues/659)) ([#681](https://github.com/clevercanary/hca-atlas-tracker/issues/681)) ([240d0f2](https://github.com/clevercanary/hca-atlas-tracker/commit/240d0f23fa01a5948c4db8f5329bd50bf8ad2795))
* entry sheet list (bare bonez) ([#657](https://github.com/clevercanary/hca-atlas-tracker/issues/657)) ([#671](https://github.com/clevercanary/hca-atlas-tracker/issues/671)) ([5def8b0](https://github.com/clevercanary/hca-atlas-tracker/commit/5def8b07233f24b2138e8c05205f99145faef3aa))
* return entry sheet validation count from atlas apis ([#678](https://github.com/clevercanary/hca-atlas-tracker/issues/678)) ([#679](https://github.com/clevercanary/hca-atlas-tracker/issues/679)) ([8202c9d](https://github.com/clevercanary/hca-atlas-tracker/commit/8202c9dd8d443f67b49b4abc17955033a14b7304))
* send bionetwork in validation tools requests ([#674](https://github.com/clevercanary/hca-atlas-tracker/issues/674)) ([#677](https://github.com/clevercanary/hca-atlas-tracker/issues/677)) ([3f1c0fd](https://github.com/clevercanary/hca-atlas-tracker/commit/3f1c0fdb1c2004843df18919df492272afa68d84))
* validate new entry sheets when a source study is updated ([#673](https://github.com/clevercanary/hca-atlas-tracker/issues/673)) ([#687](https://github.com/clevercanary/hca-atlas-tracker/issues/687)) ([3b1028d](https://github.com/clevercanary/hca-atlas-tracker/commit/3b1028d0166c75d8918803df4552918f92206ab4))
* validate shape of data received from validation tools api ([#668](https://github.com/clevercanary/hca-atlas-tracker/issues/668)) ([#675](https://github.com/clevercanary/hca-atlas-tracker/issues/675)) ([f39afcb](https://github.com/clevercanary/hca-atlas-tracker/commit/f39afcb5e5d2ec687548e0f1fd97d95f15970d7b))


### Chores

* update findable to 37.1.0 ([#669](https://github.com/clevercanary/hca-atlas-tracker/issues/669)) ([#670](https://github.com/clevercanary/hca-atlas-tracker/issues/670)) ([5b96af2](https://github.com/clevercanary/hca-atlas-tracker/commit/5b96af245aab025a20ec2d212cc5bacd4755e9a7))

## [1.18.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.17.1...v1.18.0) (2025-06-04)


### Features

* add atlas cap id field ([#648](https://github.com/clevercanary/hca-atlas-tracker/issues/648)) ([#660](https://github.com/clevercanary/hca-atlas-tracker/issues/660)) ([e7cc363](https://github.com/clevercanary/hca-atlas-tracker/commit/e7cc3639fa3bf8a5aac277c4d59d33b365fc25e5))


### Bug Fixes

* accept project urls for cap id rather than dataset urls ([#649](https://github.com/clevercanary/hca-atlas-tracker/issues/649)) ([#653](https://github.com/clevercanary/hca-atlas-tracker/issues/653)) ([862e5d6](https://github.com/clevercanary/hca-atlas-tracker/commit/862e5d6a70234d2ec0edb96fb0cc85c7f08baa93))


### Chores

* update saved cellxgene info ([#650](https://github.com/clevercanary/hca-atlas-tracker/issues/650)) ([#651](https://github.com/clevercanary/hca-atlas-tracker/issues/651)) ([33420cf](https://github.com/clevercanary/hca-atlas-tracker/commit/33420cf1589fb95fd9edee41b36a8258031d1690))

## [1.17.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.17.0...v1.17.1) (2025-05-07)


### Chores

* update cellxgene tier 1 statuses ([#644](https://github.com/clevercanary/hca-atlas-tracker/issues/644)) ([#645](https://github.com/clevercanary/hca-atlas-tracker/issues/645)) ([d9fdd9f](https://github.com/clevercanary/hca-atlas-tracker/commit/d9fdd9f63807ffbef5b5e689e551b8d91054c7a7))

## [1.17.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.16.0...v1.17.0) (2025-04-26)


### Features

* use `next-auth` for authentication ([#395](https://github.com/clevercanary/hca-atlas-tracker/issues/395)) ([#398](https://github.com/clevercanary/hca-atlas-tracker/issues/398)) ([8d679bf](https://github.com/clevercanary/hca-atlas-tracker/commit/8d679bf0cb641f7ed927b86185561e1ece1154fb))

## [1.16.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.15.0...v1.16.0) (2025-04-12)


### Features

* initial steps toward source study-focused source datasets ([#641](https://github.com/clevercanary/hca-atlas-tracker/issues/641)) ([#642](https://github.com/clevercanary/hca-atlas-tracker/issues/642)) ([daa0431](https://github.com/clevercanary/hca-atlas-tracker/commit/daa0431daaef31154c59b2bb51659b6af43a946b))
* swap order of source studies tab and source datasets tab ([#638](https://github.com/clevercanary/hca-atlas-tracker/issues/638)) ([#639](https://github.com/clevercanary/hca-atlas-tracker/issues/639)) ([39d8769](https://github.com/clevercanary/hca-atlas-tracker/commit/39d876945f80ee1afbc47a0f0436d26f8cac2889))

## [1.15.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.14.0...v1.15.0) (2025-04-09)


### Features

* allow adding any number of metadata spreadsheets to source studies ([#636](https://github.com/clevercanary/hca-atlas-tracker/issues/636)) ([#637](https://github.com/clevercanary/hca-atlas-tracker/issues/637)) ([e0d9dcc](https://github.com/clevercanary/hca-atlas-tracker/commit/e0d9dccb60b0b421560cc853302fca23cf7f4f83))


### Bug Fixes

* retain metadata spreadsheet info when cellxgene dataset is updated ([#629](https://github.com/clevercanary/hca-atlas-tracker/issues/629)) ([#634](https://github.com/clevercanary/hca-atlas-tracker/issues/634)) ([1f1b1a7](https://github.com/clevercanary/hca-atlas-tracker/commit/1f1b1a76769aba09228f209d547426b801157356))


### Chores

* delete unused `files-outdated` folder ([#622](https://github.com/clevercanary/hca-atlas-tracker/issues/622)) ([#632](https://github.com/clevercanary/hca-atlas-tracker/issues/632)) ([c4d64c6](https://github.com/clevercanary/hca-atlas-tracker/commit/c4d64c6b4cf79aeebc5e8b6f1b4a8ce420cbc7b1))

## [1.14.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.13.0...v1.14.0) (2025-03-25)


### Features

* save and display metadata spreadsheet titles for source datasets ([#625](https://github.com/clevercanary/hca-atlas-tracker/issues/625)) ([#630](https://github.com/clevercanary/hca-atlas-tracker/issues/630)) ([232216b](https://github.com/clevercanary/hca-atlas-tracker/commit/232216b53eb32bec7b6313a0137b7204262a8cfa))

## [1.13.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.12.0...v1.13.0) (2025-03-23)


### Features

* query, save, and display metadata specification sheet title in atlas form ([#602](https://github.com/clevercanary/hca-atlas-tracker/issues/602)) ([#624](https://github.com/clevercanary/hca-atlas-tracker/issues/624)) ([c973095](https://github.com/clevercanary/hca-atlas-tracker/commit/c973095c32f245cf0fa4e2961d2ab7b28b89f47f))


### Bug Fixes

* make next env vars available in the docker image ([#627](https://github.com/clevercanary/hca-atlas-tracker/issues/627)) ([#628](https://github.com/clevercanary/hca-atlas-tracker/issues/628)) ([1ac2f58](https://github.com/clevercanary/hca-atlas-tracker/commit/1ac2f5846cb07ddf15e2766059b6a1e4811d6170))
* rename google service account environment variable ([#602](https://github.com/clevercanary/hca-atlas-tracker/issues/602)) ([#626](https://github.com/clevercanary/hca-atlas-tracker/issues/626)) ([57103c2](https://github.com/clevercanary/hca-atlas-tracker/commit/57103c284423690e035d36323d936d7dc6a181ef))


### Chores

* update finable-ui to latest v22.0.0 ([#617](https://github.com/clevercanary/hca-atlas-tracker/issues/617)) ([#618](https://github.com/clevercanary/hca-atlas-tracker/issues/618)) ([f2af3ec](https://github.com/clevercanary/hca-atlas-tracker/commit/f2af3ec364f158cdee2645f5a0d8646810e10200))

## [1.12.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.11.1...v1.12.0) (2025-03-10)


### Features

* add feedback link ([#605](https://github.com/clevercanary/hca-atlas-tracker/issues/605)) ([#615](https://github.com/clevercanary/hca-atlas-tracker/issues/615)) ([2cd8a9d](https://github.com/clevercanary/hca-atlas-tracker/commit/2cd8a9da371ba8780c5e9539acfcd33fc196dea7))


### Chores

* added feedback template ([b0637e9](https://github.com/clevercanary/hca-atlas-tracker/commit/b0637e9ae3424626ce9eb24b9039f022f87d3a5a))
* added feedback template [#604](https://github.com/clevercanary/hca-atlas-tracker/issues/604) ([#606](https://github.com/clevercanary/hca-atlas-tracker/issues/606)) ([b0637e9](https://github.com/clevercanary/hca-atlas-tracker/commit/b0637e9ae3424626ce9eb24b9039f022f87d3a5a))


### Code Refactoring

* don't load entire file when reading cellxgene datasets ([#610](https://github.com/clevercanary/hca-atlas-tracker/issues/610)) ([#614](https://github.com/clevercanary/hca-atlas-tracker/issues/614)) ([47fb459](https://github.com/clevercanary/hca-atlas-tracker/commit/47fb459e7f5afa1edf024e97038c18f992ab9889))

## [1.11.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.11.0...v1.11.1) (2025-03-07)


### Content

* update tier 1 metadata info ([#610](https://github.com/clevercanary/hca-atlas-tracker/issues/610)) ([#611](https://github.com/clevercanary/hca-atlas-tracker/issues/611)) ([d0414a4](https://github.com/clevercanary/hca-atlas-tracker/commit/d0414a4765423e8cb13bd58d651957fd06c903c9))

## [1.11.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.10.1...v1.11.0) (2025-03-05)


### Features

* add tier 1 metadata status to source study dataset list ([#608](https://github.com/clevercanary/hca-atlas-tracker/issues/608)) ([#609](https://github.com/clevercanary/hca-atlas-tracker/issues/609)) ([d75ecf6](https://github.com/clevercanary/hca-atlas-tracker/commit/d75ecf6528c3c46fad13adf44c0e403a3505f4b9))
* add tier 1 metadata task and incorporate into source study status ([#591](https://github.com/clevercanary/hca-atlas-tracker/issues/591)) ([#603](https://github.com/clevercanary/hca-atlas-tracker/issues/603)) ([618c711](https://github.com/clevercanary/hca-atlas-tracker/commit/618c711f2786c3fa93c5912d4dff1597e9811428))

## [1.10.1](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.10.0...v1.10.1) (2025-02-27)


### Bug Fixes

* enable actual code for source study hca status ([#599](https://github.com/clevercanary/hca-atlas-tracker/issues/599)) ([#600](https://github.com/clevercanary/hca-atlas-tracker/issues/600)) ([5dd9773](https://github.com/clevercanary/hca-atlas-tracker/commit/5dd97736a9bc216aa7dd79837e2ef1db7fa7d1b7))

## [1.10.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.9.0...v1.10.0) (2025-02-26)


### Features

* update source study hca status labels ([#596](https://github.com/clevercanary/hca-atlas-tracker/issues/596)) ([#597](https://github.com/clevercanary/hca-atlas-tracker/issues/597)) ([690da4d](https://github.com/clevercanary/hca-atlas-tracker/commit/690da4d928e21391f5706ba6a266a16219587a3e))

## [1.9.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.8.0...v1.9.0) (2025-02-26)


### Features

* incorporate primary data status into source study hca status ([#589](https://github.com/clevercanary/hca-atlas-tracker/issues/589)) ([#593](https://github.com/clevercanary/hca-atlas-tracker/issues/593)) ([bec78d7](https://github.com/clevercanary/hca-atlas-tracker/commit/bec78d7b5dea415751fe5e4d0a56214c22a2b5ae))
* instructions section for source studies and source dataset ([#594](https://github.com/clevercanary/hca-atlas-tracker/issues/594)) ([#595](https://github.com/clevercanary/hca-atlas-tracker/issues/595)) ([858d9f3](https://github.com/clevercanary/hca-atlas-tracker/commit/858d9f385e722ee2c2794e1422366d75f646d7b7))
* update atlas source study and source dataset tables ([#588](https://github.com/clevercanary/hca-atlas-tracker/issues/588)) ([#592](https://github.com/clevercanary/hca-atlas-tracker/issues/592)) ([0b4e65d](https://github.com/clevercanary/hca-atlas-tracker/commit/0b4e65ddd8e19d20798c4debd32456beda012232))
* update name and content of source study datasets column for more clarity ([#585](https://github.com/clevercanary/hca-atlas-tracker/issues/585)) ([#586](https://github.com/clevercanary/hca-atlas-tracker/issues/586)) ([9494fd1](https://github.com/clevercanary/hca-atlas-tracker/commit/9494fd1bd9ecac518839dec46f12e5156ee1b9c6))

## [1.8.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.7.0...v1.8.0) (2025-02-05)


### Features

* add metadata correctness report to atlas detail ([#578](https://github.com/clevercanary/hca-atlas-tracker/issues/578)) ([#583](https://github.com/clevercanary/hca-atlas-tracker/issues/583)) ([988a3e9](https://github.com/clevercanary/hca-atlas-tracker/commit/988a3e9b1607f2accdc054e082d158843ba0f2da))

## [1.7.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.6.0...v1.7.0) (2025-02-01)


### Features

* add related entity urls to all validations and show "N/A" when unavailable ([#572](https://github.com/clevercanary/hca-atlas-tracker/issues/572)) ([#574](https://github.com/clevercanary/hca-atlas-tracker/issues/574)) ([8cac093](https://github.com/clevercanary/hca-atlas-tracker/commit/8cac0930928ea047aad8cd63c48589c32c85cbc1))
* add resource column to reports table ([#571](https://github.com/clevercanary/hca-atlas-tracker/issues/571)) ([#577](https://github.com/clevercanary/hca-atlas-tracker/issues/577)) ([71abba3](https://github.com/clevercanary/hca-atlas-tracker/commit/71abba34409e739cbf0f3a65671cd1144b4b5999))


### Bug Fixes

* update findable ui to resolve issue with tsv export ([#573](https://github.com/clevercanary/hca-atlas-tracker/issues/573)) ([#576](https://github.com/clevercanary/hca-atlas-tracker/issues/576)) ([e8ffdd1](https://github.com/clevercanary/hca-atlas-tracker/commit/e8ffdd147116ac521fbe82338b1979d04f9f0b3d))

## [1.6.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.5.0...v1.6.0) (2025-01-22)


### Features

* rename atlas completed status to oc endorsed ([#564](https://github.com/clevercanary/hca-atlas-tracker/issues/564)) ([#566](https://github.com/clevercanary/hca-atlas-tracker/issues/566)) ([f3f3689](https://github.com/clevercanary/hca-atlas-tracker/commit/f3f3689e7af3ab3a604f782eeba0f1dce4752579))
* rename atlas status value `COMPLETE` to `OC_ENDORSED` ([#569](https://github.com/clevercanary/hca-atlas-tracker/issues/569)) ([#570](https://github.com/clevercanary/hca-atlas-tracker/issues/570)) ([ff95529](https://github.com/clevercanary/hca-atlas-tracker/commit/ff9552990a900a5349a8218bed49337e10899d92))
* update golden sheet and integration lead columns ([#565](https://github.com/clevercanary/hca-atlas-tracker/issues/565)) ([#568](https://github.com/clevercanary/hca-atlas-tracker/issues/568)) ([16be36c](https://github.com/clevercanary/hca-atlas-tracker/commit/16be36cadba14710d83d123c5c0425ed68365361))

## [1.5.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.4.0...v1.5.0) (2025-01-22)


### Features

* add metadata spreadsheet link to atlas source dataset list ([#549](https://github.com/clevercanary/hca-atlas-tracker/issues/549)) ([#559](https://github.com/clevercanary/hca-atlas-tracker/issues/559)) ([250f6a9](https://github.com/clevercanary/hca-atlas-tracker/commit/250f6a9bb7bd9d0bc15881e329e20def69d741c1))
* added metadata specification column ([#547](https://github.com/clevercanary/hca-atlas-tracker/issues/547)) ([#552](https://github.com/clevercanary/hca-atlas-tracker/issues/552)) ([2bd70a0](https://github.com/clevercanary/hca-atlas-tracker/commit/2bd70a06c35d47c8974c3c5188bd0d6a7218c529))
* added roadmap grouping by default ([#546](https://github.com/clevercanary/hca-atlas-tracker/issues/546)) ([#551](https://github.com/clevercanary/hca-atlas-tracker/issues/551)) ([f250dd1](https://github.com/clevercanary/hca-atlas-tracker/commit/f250dd1607cc5ec43d3a3c236b109fb65012bec5))


### Chores

* renamed metadata spreadsheet ([#550](https://github.com/clevercanary/hca-atlas-tracker/issues/550)) ([#556](https://github.com/clevercanary/hca-atlas-tracker/issues/556)) ([66b46f1](https://github.com/clevercanary/hca-atlas-tracker/commit/66b46f14108d2e8ff923812627a9b37b030f6e05))

## [1.4.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.3.0...v1.4.0) (2025-01-18)


### Features

* removed confidentiality notice ([#548](https://github.com/clevercanary/hca-atlas-tracker/issues/548)) ([#555](https://github.com/clevercanary/hca-atlas-tracker/issues/555)) ([b96119a](https://github.com/clevercanary/hca-atlas-tracker/commit/b96119a4d7fcb0099c4fc184be9274fc97e45d69))


### Build System

* checkout full history and tags during build ([#523](https://github.com/clevercanary/hca-atlas-tracker/issues/523)) ([#558](https://github.com/clevercanary/hca-atlas-tracker/issues/558)) ([2e34390](https://github.com/clevercanary/hca-atlas-tracker/commit/2e343907f5f4e013fefd381bb332828f69ca2f8f))

## [1.3.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.2.0...v1.3.0) (2025-01-17)


### Features

* remove cellxgene link to make room in atlas source datasets table ([#542](https://github.com/clevercanary/hca-atlas-tracker/issues/542)) ([#544](https://github.com/clevercanary/hca-atlas-tracker/issues/544)) ([2dbee59](https://github.com/clevercanary/hca-atlas-tracker/commit/2dbee5948ead5e4c9f81dca92b1161101e2b6d18))


### Build System

* checkout latest tag during build ([#523](https://github.com/clevercanary/hca-atlas-tracker/issues/523)) ([#553](https://github.com/clevercanary/hca-atlas-tracker/issues/553)) ([a417b1e](https://github.com/clevercanary/hca-atlas-tracker/commit/a417b1ed2c33f65c05967b6e0f5b6d7e46995048))
* fetch latest tag only during build ([#523](https://github.com/clevercanary/hca-atlas-tracker/issues/523)) ([#554](https://github.com/clevercanary/hca-atlas-tracker/issues/554)) ([7409bb9](https://github.com/clevercanary/hca-atlas-tracker/commit/7409bb96546de12e7fc3dba4533f65b7837e740b))

## [1.2.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.1.0...v1.2.0) (2025-01-14)


### Features

* add additional grouping options for tasks and remove default grouping ([#538](https://github.com/clevercanary/hca-atlas-tracker/issues/538)) ([#541](https://github.com/clevercanary/hca-atlas-tracker/issues/541)) ([7912ca9](https://github.com/clevercanary/hca-atlas-tracker/commit/7912ca9951891b61e13beb64abae22a0c9fbf32e))
* add download buttons to atlas source datasets ([#526](https://github.com/clevercanary/hca-atlas-tracker/issues/526)) ([#535](https://github.com/clevercanary/hca-atlas-tracker/issues/535)) ([12dc308](https://github.com/clevercanary/hca-atlas-tracker/commit/12dc30862e8891114e99e87a8157b992bd9cb17c))
* allow grouping atlases and add grouping to roadmap filter ([#519](https://github.com/clevercanary/hca-atlas-tracker/issues/519)) ([#527](https://github.com/clevercanary/hca-atlas-tracker/issues/527)) ([74fe0cc](https://github.com/clevercanary/hca-atlas-tracker/commit/74fe0cc6fb352d2e4c43b3b88ba42ea566df13c7))
* allow grouping users ([#520](https://github.com/clevercanary/hca-atlas-tracker/issues/520)) ([#528](https://github.com/clevercanary/hca-atlas-tracker/issues/528)) ([c4d8e82](https://github.com/clevercanary/hca-atlas-tracker/commit/c4d8e826c7023924206a4f829676f30f69d06b7f))
* allow setting past target completions ([#534](https://github.com/clevercanary/hca-atlas-tracker/issues/534)) ([#536](https://github.com/clevercanary/hca-atlas-tracker/issues/536)) ([ac39388](https://github.com/clevercanary/hca-atlas-tracker/commit/ac393882f782743913625213ad799ec5eb76e14b))
* link atlas source dataset publication and study and update title label ([#524](https://github.com/clevercanary/hca-atlas-tracker/issues/524)) ([#531](https://github.com/clevercanary/hca-atlas-tracker/issues/531)) ([2b86d22](https://github.com/clevercanary/hca-atlas-tracker/commit/2b86d22a9a60aa62e7578f5b619309e738e467a2))
* relabel source study title column ([#525](https://github.com/clevercanary/hca-atlas-tracker/issues/525)) ([#529](https://github.com/clevercanary/hca-atlas-tracker/issues/529)) ([8367778](https://github.com/clevercanary/hca-atlas-tracker/commit/83677785f79072e1b994411dbca3f4312d00464c))
* show per-system ingestion task counts in atlas list rather than all tasks ([#539](https://github.com/clevercanary/hca-atlas-tracker/issues/539)) ([#543](https://github.com/clevercanary/hca-atlas-tracker/issues/543)) ([b6b2c9e](https://github.com/clevercanary/hca-atlas-tracker/commit/b6b2c9e2485573b973646e0a4bd425646887a72f))
* update atlas roadmap filter to sort by status and name ([#537](https://github.com/clevercanary/hca-atlas-tracker/issues/537)) ([#540](https://github.com/clevercanary/hca-atlas-tracker/issues/540)) ([60ef3fd](https://github.com/clevercanary/hca-atlas-tracker/commit/60ef3fd623d6acc851e45c2f89582003f8c9a97f))


### Tests

* restore user-profile mock to fix tests ([#532](https://github.com/clevercanary/hca-atlas-tracker/issues/532)) ([#533](https://github.com/clevercanary/hca-atlas-tracker/issues/533)) ([923f221](https://github.com/clevercanary/hca-atlas-tracker/commit/923f221854650906b42d1d40099eb68ac83492ae))

## [1.1.0](https://github.com/clevercanary/hca-atlas-tracker/compare/v1.0.0...v1.1.0) (2025-01-07)


### Features

* add atlas source dataset detail page ([#489](https://github.com/clevercanary/hca-atlas-tracker/issues/489)) ([#504](https://github.com/clevercanary/hca-atlas-tracker/issues/504)) ([d08f22b](https://github.com/clevercanary/hca-atlas-tracker/commit/d08f22b82de3d58c220cacb1474358f531051e90))
* add cellxgene collection id to atlas forms ([#484](https://github.com/clevercanary/hca-atlas-tracker/issues/484)) ([#486](https://github.com/clevercanary/hca-atlas-tracker/issues/486)) ([a36d125](https://github.com/clevercanary/hca-atlas-tracker/commit/a36d1258710132a556e95b807813b0d108ee2525))
* add doi input to atlas forms ([#485](https://github.com/clevercanary/hca-atlas-tracker/issues/485)) ([#497](https://github.com/clevercanary/hca-atlas-tracker/issues/497)) ([168d66f](https://github.com/clevercanary/hca-atlas-tracker/commit/168d66f2b529a19a5418ccf13387cb5f16bca2bf))
* add metadata specification field to atlas edit form ([#488](https://github.com/clevercanary/hca-atlas-tracker/issues/488)) ([#499](https://github.com/clevercanary/hca-atlas-tracker/issues/499)) ([aab4f67](https://github.com/clevercanary/hca-atlas-tracker/commit/aab4f67bf03c5fc107b5a9dc097cd47c008b86a0))
* add publication column to atlas source datasets list and make related adjustments ([#490](https://github.com/clevercanary/hca-atlas-tracker/issues/490)) ([#501](https://github.com/clevercanary/hca-atlas-tracker/issues/501)) ([6d51232](https://github.com/clevercanary/hca-atlas-tracker/commit/6d51232d0b30cd7258f058fb70b6f0217a582fa1))
* add release please to automate releases ([#435](https://github.com/clevercanary/hca-atlas-tracker/issues/435)) ([#446](https://github.com/clevercanary/hca-atlas-tracker/issues/446)) ([7642198](https://github.com/clevercanary/hca-atlas-tracker/commit/76421987b118d49eed746b50b9f64fcbc037c320))
* add source dataset count to atlas list ([#494](https://github.com/clevercanary/hca-atlas-tracker/issues/494)) ([#507](https://github.com/clevercanary/hca-atlas-tracker/issues/507)) ([bb32b0e](https://github.com/clevercanary/hca-atlas-tracker/commit/bb32b0e0115c41ce50118de77d1030e5026b7518))
* add status input to atlas edit form ([#495](https://github.com/clevercanary/hca-atlas-tracker/issues/495)) ([#509](https://github.com/clevercanary/hca-atlas-tracker/issues/509)) ([0a9ae14](https://github.com/clevercanary/hca-atlas-tracker/commit/0a9ae14f52416890d7c2569577061e1fd8c90ef6))
* add title to atlas cellxgene collection input ([#505](https://github.com/clevercanary/hca-atlas-tracker/issues/505)) ([#506](https://github.com/clevercanary/hca-atlas-tracker/issues/506)) ([2784028](https://github.com/clevercanary/hca-atlas-tracker/commit/27840288e9fcf2cd1bb861d58121eef589cf9775))
* add version info to footer ([#459](https://github.com/clevercanary/hca-atlas-tracker/issues/459)) ([#460](https://github.com/clevercanary/hca-atlas-tracker/issues/460)) ([04d5089](https://github.com/clevercanary/hca-atlas-tracker/commit/04d5089cbd11ecf26fdca91fd9a5b1b510860867))
* allow adding/removing integration leads ([#456](https://github.com/clevercanary/hca-atlas-tracker/issues/456)) ([#463](https://github.com/clevercanary/hca-atlas-tracker/issues/463)) ([42e82db](https://github.com/clevercanary/hca-atlas-tracker/commit/42e82db7f1f05e2960ccca32695a49fc101f393a))
* allow linking source datasets to atlases ([#467](https://github.com/clevercanary/hca-atlas-tracker/issues/467)) ([#479](https://github.com/clevercanary/hca-atlas-tracker/issues/479)) ([73bd56a](https://github.com/clevercanary/hca-atlas-tracker/commit/73bd56a069f23d44adfcf17572d6f383a17a35c0))
* create account automatically when unregistered user logs in ([#464](https://github.com/clevercanary/hca-atlas-tracker/issues/464)) ([#466](https://github.com/clevercanary/hca-atlas-tracker/issues/466)) ([8a9bff3](https://github.com/clevercanary/hca-atlas-tracker/commit/8a9bff36719f899eb23c67eab248ab7718b3d3a9))
* implement group by for lists ([#414](https://github.com/clevercanary/hca-atlas-tracker/issues/414)) ([#500](https://github.com/clevercanary/hca-atlas-tracker/issues/500)) ([d03023f](https://github.com/clevercanary/hca-atlas-tracker/commit/d03023f72ad1a4936ba4a0eb1fda0c7eef07f283))
* include entity lists in breadcrumbs ([#471](https://github.com/clevercanary/hca-atlas-tracker/issues/471)) ([#474](https://github.com/clevercanary/hca-atlas-tracker/issues/474)) ([36f6548](https://github.com/clevercanary/hca-atlas-tracker/commit/36f6548ad622f348b71207899dd19c24f17de26c))
* make atlas wave and integration lead columns hidden by default ([#491](https://github.com/clevercanary/hca-atlas-tracker/issues/491)) ([#508](https://github.com/clevercanary/hca-atlas-tracker/issues/508)) ([755091a](https://github.com/clevercanary/hca-atlas-tracker/commit/755091aa01adaa5a3bb9bbb8df7418a2339b8820))
* option to add row count on tables ([#415](https://github.com/clevercanary/hca-atlas-tracker/issues/415)) ([#465](https://github.com/clevercanary/hca-atlas-tracker/issues/465)) ([ce461e0](https://github.com/clevercanary/hca-atlas-tracker/commit/ce461e01cf60eef3def2aeff5a115f427d97b145))
* rename source study source datasets to "datasets" in ui ([#470](https://github.com/clevercanary/hca-atlas-tracker/issues/470)) ([#473](https://github.com/clevercanary/hca-atlas-tracker/issues/473)) ([16cd346](https://github.com/clevercanary/hca-atlas-tracker/commit/16cd3463abc8f89e1d8c40fa7b5626369dc7e7d3))
* revert label from "Deadline" to "Target Completion" ([#512](https://github.com/clevercanary/hca-atlas-tracker/issues/512)) ([#518](https://github.com/clevercanary/hca-atlas-tracker/issues/518)) ([b0dd4ee](https://github.com/clevercanary/hca-atlas-tracker/commit/b0dd4ee4ae63e1b2765d9f011472e221f6603996))
* set version environment variables during builds ([#521](https://github.com/clevercanary/hca-atlas-tracker/issues/521)) ([#522](https://github.com/clevercanary/hca-atlas-tracker/issues/522)) ([dfa07a9](https://github.com/clevercanary/hca-atlas-tracker/commit/dfa07a9c0640de56f861564dcfa8a327c6403a06))
* update findable-ui to latest v21.0.0 ([#516](https://github.com/clevercanary/hca-atlas-tracker/issues/516)) ([#517](https://github.com/clevercanary/hca-atlas-tracker/issues/517)) ([c7acf5f](https://github.com/clevercanary/hca-atlas-tracker/commit/c7acf5fd4baa6d950ed0cf5329c532e75bf15d3f))


### Bug Fixes

* add venv to pretier ignore ([#447](https://github.com/clevercanary/hca-atlas-tracker/issues/447)) ([#449](https://github.com/clevercanary/hca-atlas-tracker/issues/449)) ([d47a1ad](https://github.com/clevercanary/hca-atlas-tracker/commit/d47a1ad5204746b5ff22ddcefdd2f308dbc9873a))
* avoid error when saving published source study ([#496](https://github.com/clevercanary/hca-atlas-tracker/issues/496)) ([#510](https://github.com/clevercanary/hca-atlas-tracker/issues/510)) ([c1a152c](https://github.com/clevercanary/hca-atlas-tracker/commit/c1a152c05279bfd54b359a1f3906a62cd752ba45))
* disabled integration lead buttons when user doesn't have edit access ([#513](https://github.com/clevercanary/hca-atlas-tracker/issues/513)) ([#514](https://github.com/clevercanary/hca-atlas-tracker/issues/514)) ([9d2a0a9](https://github.com/clevercanary/hca-atlas-tracker/commit/9d2a0a97d598ae84532a6de89451b1f33101ca31))
* resolve error when searching `disabled` filter ([#493](https://github.com/clevercanary/hca-atlas-tracker/issues/493)) ([#498](https://github.com/clevercanary/hca-atlas-tracker/issues/498)) ([5e081af](https://github.com/clevercanary/hca-atlas-tracker/commit/5e081af62822a7de85dfd1f24643a5c8eef9d3a4))
* simplify release please config and remove pat ([#452](https://github.com/clevercanary/hca-atlas-tracker/issues/452)) ([#453](https://github.com/clevercanary/hca-atlas-tracker/issues/453)) ([b74860e](https://github.com/clevercanary/hca-atlas-tracker/commit/b74860e7ed8e88a6661f0fc6a00e7d2cc96e237f))


### Chores

* add `content` commit type to commitlint config ([#454](https://github.com/clevercanary/hca-atlas-tracker/issues/454)) ([#455](https://github.com/clevercanary/hca-atlas-tracker/issues/455)) ([88030bd](https://github.com/clevercanary/hca-atlas-tracker/commit/88030bdd987454bde26a40ca3f985d04e951af6f))
* removed the 'no.' after 'DOI no.' ([#469](https://github.com/clevercanary/hca-atlas-tracker/issues/469)) ([#480](https://github.com/clevercanary/hca-atlas-tracker/issues/480)) ([0561003](https://github.com/clevercanary/hca-atlas-tracker/commit/0561003518d8fc50287c4ba19057e3a84b0e6463))
* updated findable-ui to latest v20.0.0 ([#511](https://github.com/clevercanary/hca-atlas-tracker/issues/511)) ([#515](https://github.com/clevercanary/hca-atlas-tracker/issues/515)) ([4d719f4](https://github.com/clevercanary/hca-atlas-tracker/commit/4d719f425b4fab7417f9dd06dbb6560696974c66))
* upgrade findable-ui to 14.0.0 ([#431](https://github.com/clevercanary/hca-atlas-tracker/issues/431)) ([#450](https://github.com/clevercanary/hca-atlas-tracker/issues/450)) ([797a445](https://github.com/clevercanary/hca-atlas-tracker/commit/797a4452e20064e19a0885f9e3956c8c68d2cb4f))
* upgrade findable-ui to 15.0.0 ([#457](https://github.com/clevercanary/hca-atlas-tracker/issues/457)) ([#458](https://github.com/clevercanary/hca-atlas-tracker/issues/458)) ([eac0e69](https://github.com/clevercanary/hca-atlas-tracker/commit/eac0e696bf0fa70d420bde49a50da5e1f3dfe101))


### Content

* replace "requesting access" page with "requesting elevated permissions" ([#475](https://github.com/clevercanary/hca-atlas-tracker/issues/475)) ([#477](https://github.com/clevercanary/hca-atlas-tracker/issues/477)) ([14fd3a4](https://github.com/clevercanary/hca-atlas-tracker/commit/14fd3a4f835c54d633703b4b2a95ddb098c0e269))
