# Changelog

All notable changes to this project will be documented in this file by release-please based on conventional commits.

## [1.206.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.205.1...v1.206.0) (2026-12-29)


### Features

* **salesforce:** add instance_url to oauth account options ([#2977](https://github.com/rudderlabs/rudder-integrations-config/issues/2977)) ([2cd60cf](https://github.com/rudderlabs/rudder-integrations-config/commit/2cd60cf2442cb0908c0f7302622aa42bc9939427))


### Miscellaneous

* **http:** remove v2 destination feature flag ([#2988](https://github.com/rudderlabs/rudder-integrations-config/issues/2988)) ([7ab51b3](https://github.com/rudderlabs/rudder-integrations-config/commit/7ab51b37633e7f6103e9101e1964fc47bac361dc))

## [1.205.1](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.205.0...v1.205.1) (2026-12-23)


### Bug Fixes

* **clevertap:** forward only config keys the client SDKs use ([#2982](https://github.com/rudderlabs/rudder-integrations-config/issues/2982)) ([f0834ec](https://github.com/rudderlabs/rudder-integrations-config/commit/f0834ec3a4ca6f7f8f62b56b29543fbd97c1ce67))
* **lotame:** validate URL templates and mapping keys [SDK-7784] ([#2978](https://github.com/rudderlabs/rudder-integrations-config/issues/2978)) ([d70358d](https://github.com/rudderlabs/rudder-integrations-config/commit/d70358d26cab1d06c4431b120a5289b5c2712d9c))
* marketo bulk upload accepts any munchkin id ([#2976](https://github.com/rudderlabs/rudder-integrations-config/issues/2976)) ([ba571fe](https://github.com/rudderlabs/rudder-integrations-config/commit/ba571fe7dd7d5eee2234460d98cd31745031ad47))
* **monday:** accept only digits for board id ([#2981](https://github.com/rudderlabs/rudder-integrations-config/issues/2981)) ([c26c29d](https://github.com/rudderlabs/rudder-integrations-config/commit/c26c29d6bad6590328ede5b343b979e6f221b7de))
* **schema-generator:** require credentials when authMethod is absent ([#2983](https://github.com/rudderlabs/rudder-integrations-config/issues/2983)) ([d920e4e](https://github.com/rudderlabs/rudder-integrations-config/commit/d920e4e7168f507846cbbd01a6b0addbb20d42c4))

## [1.205.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.204.0...v1.205.0) (2026-12-18)


### Features

* **customerio_audience:** add version 2 with a linked account (DEX-1326) ([#2974](https://github.com/rudderlabs/rudder-integrations-config/issues/2974)) ([c339380](https://github.com/rudderlabs/rudder-integrations-config/commit/c339380b26e6c7e43cd68f9a3b4ebf79c5c7a575))

## [1.204.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.203.1...v1.204.0) (2026-12-17)


### Features

* **salesforce_bulk_upload:** add dedicated v2 oauth account ([#2968](https://github.com/rudderlabs/rudder-integrations-config/issues/2968)) ([09c1c8d](https://github.com/rudderlabs/rudder-integrations-config/commit/09c1c8d0a401e7281820c632f2e9b212660cf761))

## [1.203.1](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.203.0...v1.203.1) (2026-12-17)


### Bug Fixes

* validate TVSquared and Qualtrics ID formats ([#2970](https://github.com/rudderlabs/rudder-integrations-config/issues/2970)) ([407eb07](https://github.com/rudderlabs/rudder-integrations-config/commit/407eb0786fb2151059aaf3d0114155442f1a7ce3))


### Miscellaneous

* add terraform impact analysis skill ([#2967](https://github.com/rudderlabs/rudder-integrations-config/issues/2967)) ([075425e](https://github.com/rudderlabs/rudder-integrations-config/commit/075425e4e5aa6f36e2a3d90a23b90129a9ed573c))

## [1.203.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.202.0...v1.203.0) (2026-12-16)


### Features

* **config:** add optional sha384 integrity settings for script urls ([#2928](https://github.com/rudderlabs/rudder-integrations-config/issues/2928)) ([9bbc8a8](https://github.com/rudderlabs/rudder-integrations-config/commit/9bbc8a853b87860a3b1e7df5ce66e5dd0e0aa8a7))


### Bug Fixes

* **webhook:** accept a null webhook source config ([#2966](https://github.com/rudderlabs/rudder-integrations-config/issues/2966)) ([ce43e04](https://github.com/rudderlabs/rudder-integrations-config/commit/ce43e0494c340f834f88c9438b689df916062f8c))


### Miscellaneous

* **ci:** update dependabot config and disable checkout credential persistence ([#2964](https://github.com/rudderlabs/rudder-integrations-config/issues/2964)) ([70c2769](https://github.com/rudderlabs/rudder-integrations-config/commit/70c27699bc3c544a3075474ad24a74acd1ee9693))
* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#2932](https://github.com/rudderlabs/rudder-integrations-config/issues/2932)) ([4475d17](https://github.com/rudderlabs/rudder-integrations-config/commit/4475d179f1c840e3a1de411689b8cabaa64e0f3e))

## [1.202.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.201.0...v1.202.0) (2026-12-15)


### Features

* **webhook:** add User ID field path setting to webhook source ([#2949](https://github.com/rudderlabs/rudder-integrations-config/issues/2949)) ([991d7c8](https://github.com/rudderlabs/rudder-integrations-config/commit/991d7c84247d621bf0b608948c0776ed792a51ea))
* **wingify:** add Wingify web device-mode destination ([#2962](https://github.com/rudderlabs/rudder-integrations-config/issues/2962)) ([f5eca2c](https://github.com/rudderlabs/rudder-integrations-config/commit/f5eca2cbc7d50af72ed9050f7705983258aee69a))


### Bug Fixes

* drop unused cloud and shopify source types from bing ads and x audience ([#2956](https://github.com/rudderlabs/rudder-integrations-config/issues/2956)) ([cf1ad2f](https://github.com/rudderlabs/rudder-integrations-config/commit/cf1ad2f55d6a1016244de95a06c3b2595407619a))


### Miscellaneous

* **deps:** bump actions/setup-node from 7.1.0 to 7.2.0 ([#2957](https://github.com/rudderlabs/rudder-integrations-config/issues/2957)) ([cc84ea3](https://github.com/rudderlabs/rudder-integrations-config/commit/cc84ea37f461b9df8aff7060c86d8ecab1d36cfe))
* **deps:** bump step-security/harden-runner from 2.23.0 to 2.24.0 ([#2958](https://github.com/rudderlabs/rudder-integrations-config/issues/2958)) ([c21b51f](https://github.com/rudderlabs/rudder-integrations-config/commit/c21b51f079f90164c1492e1e10e34dbde9209221))

## [1.201.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.200.0...v1.201.0) (2026-12-09)


### Features

* **maxcompute:** move maxcompute destination to public beta ([#2948](https://github.com/rudderlabs/rudder-integrations-config/issues/2948)) ([646438a](https://github.com/rudderlabs/rudder-integrations-config/commit/646438adff7a549f336dba756d6f190d721e2dc7))
* promote HubSpot, Braze and Gainsight PX Audience to GA ([#2947](https://github.com/rudderlabs/rudder-integrations-config/issues/2947)) ([9023c99](https://github.com/rudderlabs/rudder-integrations-config/commit/9023c995432077dc65b4a406b37622a639edb10c))


### Bug Fixes

* correct klaviyo bulk upload list id note ([#2955](https://github.com/rudderlabs/rudder-integrations-config/issues/2955)) ([1301775](https://github.com/rudderlabs/rudder-integrations-config/commit/13017759c7046503d37d89b6d44b9c1d3a109cd7))


### Miscellaneous

* **googlepubsub:** remove workload identity federation feature flag ([#2945](https://github.com/rudderlabs/rudder-integrations-config/issues/2945)) ([9bbd22a](https://github.com/rudderlabs/rudder-integrations-config/commit/9bbd22ae181387a219e3a8d1544974e1a856721e))

## [1.200.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.199.0...v1.200.0) (2026-12-08)


### Features

* **sftp:** make source public beta ([#2940](https://github.com/rudderlabs/rudder-integrations-config/issues/2940)) ([0a18a29](https://github.com/rudderlabs/rudder-integrations-config/commit/0a18a29cd9566bd8224eec1165cbfc681b42cb26))
* **topsort:** allow Promotion Viewed and Promotion Clicked in event mapping ([#2943](https://github.com/rudderlabs/rudder-integrations-config/issues/2943)) ([f7be2d4](https://github.com/rudderlabs/rudder-integrations-config/commit/f7be2d4a1682978d08e434ea82efc724cbf08035))


### Bug Fixes

* **ci:** validate every changed file, and only generator inputs ([#2892](https://github.com/rudderlabs/rudder-integrations-config/issues/2892)) ([8b1a2ad](https://github.com/rudderlabs/rudder-integrations-config/commit/8b1a2ad6d0519839dd3720f3af3c852e0d2f6973))
* **googleads:** remove sdk base URL default [INT-7811] ([#2944](https://github.com/rudderlabs/rudder-integrations-config/issues/2944)) ([2556576](https://github.com/rudderlabs/rudder-integrations-config/commit/2556576968df9efce24c4108ab9b96fc0e4bee45))

## [1.199.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.198.0...v1.199.0) (2026-12-04)


### Features

* **googlepubsub:** add gated workload identity federation config ([#2927](https://github.com/rudderlabs/rudder-integrations-config/issues/2927)) ([ec3acf4](https://github.com/rudderlabs/rudder-integrations-config/commit/ec3acf41e4456b81b4cc5cbdfef541639a3359d9))
* promote Iterable Audience and Pinterest Audience to GA ([#2938](https://github.com/rudderlabs/rudder-integrations-config/issues/2938)) ([bc7fc53](https://github.com/rudderlabs/rudder-integrations-config/commit/bc7fc5354414322d1514c04e9a37dbc4b0428723))
* **zendesk:** prepare oauth-backed destination v2 ([#2925](https://github.com/rudderlabs/rudder-integrations-config/issues/2925)) ([39119b0](https://github.com/rudderlabs/rudder-integrations-config/commit/39119b027794c548b5c3982dffed3ea8867d87bf))


### Miscellaneous

* accept prefixed loops api keys ([#2934](https://github.com/rudderlabs/rudder-integrations-config/issues/2934)) ([b589419](https://github.com/rudderlabs/rudder-integrations-config/commit/b589419d66b3e90ed5ab77caa8b8980036f6e09e))
* **accoil_analytics:** hide and deprecate Accoil Analytics destination ([#2937](https://github.com/rudderlabs/rudder-integrations-config/issues/2937)) ([d4f2170](https://github.com/rudderlabs/rudder-integrations-config/commit/d4f21701988e20d4cbefdaadf24b65a88a25ccaa))
* **deps-dev:** bump terser from 5.31.6 to 5.51.4 ([#2933](https://github.com/rudderlabs/rudder-integrations-config/issues/2933)) ([977e315](https://github.com/rudderlabs/rudder-integrations-config/commit/977e3159f9e4955b3d197b1afb92f4297f88dfc5))
* **deps:** bump actions/create-github-app-token from 3.3.0 to 3.4.0 ([#2921](https://github.com/rudderlabs/rudder-integrations-config/issues/2921)) ([899d72f](https://github.com/rudderlabs/rudder-integrations-config/commit/899d72f7976e0e46738b51cf7cbd08dc3afe3c1a))
* **deps:** bump glob from 14.0.2 to 14.0.6 ([#2929](https://github.com/rudderlabs/rudder-integrations-config/issues/2929)) ([08ee03e](https://github.com/rudderlabs/rudder-integrations-config/commit/08ee03e7333aba04399f6f7c9716541cc849975d))
* **deps:** bump minimatch from 11.0.4 to 11.0.10 ([#2930](https://github.com/rudderlabs/rudder-integrations-config/issues/2930)) ([b611b56](https://github.com/rudderlabs/rudder-integrations-config/commit/b611b563ab0d6131f56911f6d8231022c83dc934))
* **deps:** bump slackapi/slack-github-action from 4.0.0 to 4.1.0 ([#2920](https://github.com/rudderlabs/rudder-integrations-config/issues/2920)) ([869bb7a](https://github.com/rudderlabs/rudder-integrations-config/commit/869bb7ad6eecf16fe198361cc00bda179a21ec1d))
* **deps:** bump step-security/harden-runner from 2.22.3 to 2.23.0 ([#2919](https://github.com/rudderlabs/rudder-integrations-config/issues/2919)) ([ef85142](https://github.com/rudderlabs/rudder-integrations-config/commit/ef85142b85730229355cd471bc05d6a9e95d387e))
* **deps:** bump trufflesecurity/trufflehog from 38999f88bed87fce0861ac313cbca06267b439c7 to e32e7455a7cade3bf7e5d8497476e8598553ebea ([#2936](https://github.com/rudderlabs/rudder-integrations-config/issues/2936)) ([01c8eca](https://github.com/rudderlabs/rudder-integrations-config/commit/01c8ecac1fbbc4ed92bed13e1f66b41cfd6e54be))

## [1.198.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.197.0...v1.198.0) (2026-12-02)


### Features

* **accounts:** add Salesforce OAuth deprecation banner copy ([#2926](https://github.com/rudderlabs/rudder-integrations-config/issues/2926)) ([3794858](https://github.com/rudderlabs/rudder-integrations-config/commit/3794858cac8e74742b4977a14b0ff3172e2c07f6))
* **maxcompute:** allow mirror and full sync modes on the MaxCompute source ([#2918](https://github.com/rudderlabs/rudder-integrations-config/issues/2918)) ([e798b11](https://github.com/rudderlabs/rudder-integrations-config/commit/e798b1150a714547d77b232d98f62d736dc71b28))
* **zendesk:** migrate v1 destination to form builder ([#2922](https://github.com/rudderlabs/rudder-integrations-config/issues/2922)) ([c0efb7e](https://github.com/rudderlabs/rudder-integrations-config/commit/c0efb7ea755acb82c82980c02c70182864c042d5))

## [1.197.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.196.1...v1.197.0) (2026-11-20)


### Features

* **maxcompute:** add the gated MaxCompute rETL source and SOURCE_MAXCOMPUTE account ([#2913](https://github.com/rudderlabs/rudder-integrations-config/issues/2913)) ([4517c7f](https://github.com/rudderlabs/rudder-integrations-config/commit/4517c7f32b1fc6f2ff0e9404b9fb307b482f0015))

## [1.196.1](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.196.0...v1.196.1) (2026-11-19)


### Bug Fixes

* **rokt:** promote destination to GA ([#2915](https://github.com/rudderlabs/rudder-integrations-config/issues/2915)) ([145f51d](https://github.com/rudderlabs/rudder-integrations-config/commit/145f51d7d4b73ab0eebc685c15d815c1d928dfa4))

## [1.196.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.195.0...v1.196.0) (2026-11-19)


### Features

* **braze_audience:** let accounts choose the standard /users/track endpoint ([#2910](https://github.com/rudderlabs/rudder-integrations-config/issues/2910)) ([0ec71d2](https://github.com/rudderlabs/rudder-integrations-config/commit/0ec71d2184336d51002dcfec6a749bab92a06249))


### Bug Fixes

* **http:** require supported message types for v2 ([#2908](https://github.com/rudderlabs/rudder-integrations-config/issues/2908)) ([979fe4f](https://github.com/rudderlabs/rudder-integrations-config/commit/979fe4f462cca0481ba5db712a03fe495a0bd7a6))
* **openai-ads:** label account key field as Conversions API key ([#2906](https://github.com/rudderlabs/rudder-integrations-config/issues/2906)) ([85cff79](https://github.com/rudderlabs/rudder-integrations-config/commit/85cff793ec771a6fd2b790058936abe514549f6c))


### Miscellaneous

* **audience-destinations:** ungate HubSpot Audience and Gainsight PX Audience ([#2909](https://github.com/rudderlabs/rudder-integrations-config/issues/2909)) ([5b509f4](https://github.com/rudderlabs/rudder-integrations-config/commit/5b509f46a739c555f16c2678cf0aeecd5480f98d))


### Documentation

* single errorMessage rule for conditional validation ([#2914](https://github.com/rudderlabs/rudder-integrations-config/issues/2914)) ([cfd0b0d](https://github.com/rudderlabs/rudder-integrations-config/commit/cfd0b0d6770536676d157652fcb040665e9142e3))
* sync contributing guide with current conventions and skills ([#2905](https://github.com/rudderlabs/rudder-integrations-config/issues/2905)) ([21d2a8c](https://github.com/rudderlabs/rudder-integrations-config/commit/21d2a8c8f3ee2aa7517da6a07f2dc27335676dd1))

## [1.195.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.194.0...v1.195.0) (2026-11-13)


### Features

* enterprise-only 5/10/15-min warehouse syncs via HIGH_GRANULARITY_WH_SYNC ([#2904](https://github.com/rudderlabs/rudder-integrations-config/issues/2904)) ([7195c56](https://github.com/rudderlabs/rudder-integrations-config/commit/7195c5617cb87a79e14095729b3e2cbc8125610b))
* **http:** add v2 event override group definition ([#2901](https://github.com/rudderlabs/rudder-integrations-config/issues/2901)) ([46cadb0](https://github.com/rudderlabs/rudder-integrations-config/commit/46cadb0a6adfac276b4a7342939eb0153bb57dbe))


### Bug Fixes

* **custom-audience:** remove GA OAuth account visibility gates ([#2896](https://github.com/rudderlabs/rudder-integrations-config/issues/2896)) ([885eba3](https://github.com/rudderlabs/rudder-integrations-config/commit/885eba3ffcd5257564948644640d3116cdc70a3d))
* **http:** allow blank account id when authentication is disabled ([#2900](https://github.com/rudderlabs/rudder-integrations-config/issues/2900)) ([2cb6065](https://github.com/rudderlabs/rudder-integrations-config/commit/2cb6065f016576e1a1df185a349669d1affbb770))
* **http:** clear account selection when authentication is hidden ([#2899](https://github.com/rudderlabs/rudder-integrations-config/issues/2899)) ([b06f078](https://github.com/rudderlabs/rudder-integrations-config/commit/b06f078b7c03c0362ab59a8952f735201ccda195))
* **http:** default v2 maxBatchSize to 5000 ([#2895](https://github.com/rudderlabs/rudder-integrations-config/issues/2895)) ([5f67e60](https://github.com/rudderlabs/rudder-integrations-config/commit/5f67e6088409e6f4d6594e2e6447eb00cee43ac8))
* **http:** reject FORM event-override batch sizes ([#2903](https://github.com/rudderlabs/rudder-integrations-config/issues/2903)) ([7edb9bf](https://github.com/rudderlabs/rudder-integrations-config/commit/7edb9bfe6d423e98b7cbb91eaa0b5d12a42c5241))
* **http:** render the v2 request builder in initial setup ([#2893](https://github.com/rudderlabs/rudder-integrations-config/issues/2893)) ([c03f123](https://github.com/rudderlabs/rudder-integrations-config/commit/c03f123eafc8c59318e1d6faf3d20f3feb03b812))


### Documentation

* add new integration icons in rudder-icons, not Figma ([#2902](https://github.com/rudderlabs/rudder-integrations-config/issues/2902)) ([56c1cad](https://github.com/rudderlabs/rudder-integrations-config/commit/56c1cadffbed5f6a89cb7b71dcd381747807932b))

## [1.194.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.193.0...v1.194.0) (2026-11-10)


### Features

* **config:** add gated maxcompute destination and accounts ([#2887](https://github.com/rudderlabs/rudder-integrations-config/issues/2887)) ([8cf1bbf](https://github.com/rudderlabs/rudder-integrations-config/commit/8cf1bbfc7612190c2b681bdee2cf733454260e84))
* **custom-audience:** add gated oauth accounts ([#2860](https://github.com/rudderlabs/rudder-integrations-config/issues/2860)) ([d8b76da](https://github.com/rudderlabs/rudder-integrations-config/commit/d8b76da83f62f9f54118e88923aefec418011b77))
* **everflow:** make destination visible in public beta ([#2886](https://github.com/rudderlabs/rudder-integrations-config/issues/2886)) ([75e18bc](https://github.com/rudderlabs/rudder-integrations-config/commit/75e18bc3aa448d5917991d8eeab66dd18477f2ca))
* **http:** add gated account-backed v2 definition ([#2891](https://github.com/rudderlabs/rudder-integrations-config/issues/2891)) ([f3e1106](https://github.com/rudderlabs/rudder-integrations-config/commit/f3e110664b1be31094a86c6e7889f563f3870b00))
* **http:** add gated v2 definition and preserve supported v1 archive ([#2871](https://github.com/rudderlabs/rudder-integrations-config/issues/2871)) ([5af533b](https://github.com/rudderlabs/rudder-integrations-config/commit/5af533b3a3f63951b408fe447de9aa4c1f5ca19b))
* **http:** expose xml and form body formats in v2 definition ([#2890](https://github.com/rudderlabs/rudder-integrations-config/issues/2890)) ([d4824c5](https://github.com/rudderlabs/rudder-integrations-config/commit/d4824c5476cafb85d3414b81f6ab7d38e6610052))
* **rokt:** make destination public beta ([#2885](https://github.com/rudderlabs/rudder-integrations-config/issues/2885)) ([56e9eaf](https://github.com/rudderlabs/rudder-integrations-config/commit/56e9eafbdb2e3d298552522cb12762f496374c1f))


### Miscellaneous

* **ci:** remove the commitlint workflow ([#2883](https://github.com/rudderlabs/rudder-integrations-config/issues/2883)) ([2622c1d](https://github.com/rudderlabs/rudder-integrations-config/commit/2622c1daf1c3f9bf9635d77e54495fd8203d7166))
* **deps:** bump glob from 12.0.0 to 14.0.2 ([#2882](https://github.com/rudderlabs/rudder-integrations-config/issues/2882)) ([0608136](https://github.com/rudderlabs/rudder-integrations-config/commit/06081364f8e252a44dbf52ca0dbe2103482510a5))
* **deps:** bump slackapi/slack-github-action from 2.1.1 to 4.0.0 ([#2614](https://github.com/rudderlabs/rudder-integrations-config/issues/2614)) ([d33b0d2](https://github.com/rudderlabs/rudder-integrations-config/commit/d33b0d27465122e532d1e97f504ed3b4197747ef))
* **deps:** bump step-security/harden-runner from 2.22.1 to 2.22.3 ([#2888](https://github.com/rudderlabs/rudder-integrations-config/issues/2888)) ([2bdd80d](https://github.com/rudderlabs/rudder-integrations-config/commit/2bdd80df9c44f86c89a33bf515723bfa3c32468e))

## [1.193.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.192.0...v1.193.0) (2026-11-02)


### Features

* label deprecated tiktok standard events as legacy ([#2875](https://github.com/rudderlabs/rudder-integrations-config/issues/2875)) ([fbddde0](https://github.com/rudderlabs/rudder-integrations-config/commit/fbddde07a888c6bdce9a67cc50434afeb0dc533c))
* make microsoft fabric destination public beta ([#2872](https://github.com/rudderlabs/rudder-integrations-config/issues/2872)) ([826be19](https://github.com/rudderlabs/rudder-integrations-config/commit/826be19a5f722c5bf8a9b91029b113e87bd809de))
* preserve per-major destination options in deploy archives ([#2874](https://github.com/rudderlabs/rudder-integrations-config/issues/2874)) ([cffad78](https://github.com/rudderlabs/rudder-integrations-config/commit/cffad78267aad28361250f5d6b5dbdebc7e553bf))
* **pushwoosh:** make destination generally available ([#2881](https://github.com/rudderlabs/rudder-integrations-config/issues/2881)) ([744a718](https://github.com/rudderlabs/rudder-integrations-config/commit/744a718f805c87668dd3beacfc8242da31431fbf))


### Miscellaneous

* **deps:** bump actions/create-github-app-token from 3.2.0 to 3.3.0 ([#2856](https://github.com/rudderlabs/rudder-integrations-config/issues/2856)) ([4cb41d4](https://github.com/rudderlabs/rudder-integrations-config/commit/4cb41d4c4d4a421ea17968fa178d32641750cd06))
* **deps:** bump psf/black from 26.5.1 to 26.10.1 ([#2833](https://github.com/rudderlabs/rudder-integrations-config/issues/2833)) ([6e1b43c](https://github.com/rudderlabs/rudder-integrations-config/commit/6e1b43c2fb240258837340af9ff3bdab05c43ba3))
* **husky:** run hooks without husky install, drop jest from pre-commit ([#2841](https://github.com/rudderlabs/rudder-integrations-config/issues/2841)) ([da4375d](https://github.com/rudderlabs/rudder-integrations-config/commit/da4375de48f7e75f40abdffe0a49e0303a69e84b))
* move the PR title check to check-pr-title v2.0.3 ([#2873](https://github.com/rudderlabs/rudder-integrations-config/issues/2873)) ([65a196d](https://github.com/rudderlabs/rudder-integrations-config/commit/65a196d82228a56cbdd2489cd10da51e0acbef96))


### Documentation

* require consentSettings section in Configuration settings ([#2863](https://github.com/rudderlabs/rudder-integrations-config/issues/2863)) ([b3e1f32](https://github.com/rudderlabs/rudder-integrations-config/commit/b3e1f323505ca5691032defa1e4c76bf06ed432d))
* reserve supportedMessageTypes destination config key ([#2879](https://github.com/rudderlabs/rudder-integrations-config/issues/2879)) ([e8cfea5](https://github.com/rudderlabs/rudder-integrations-config/commit/e8cfea550ec67071a21603492e4cf72d7742d906))

## [1.192.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.191.0...v1.192.0) (2026-10-26)


### Features

* promote bigquery stream all events to ga ([#2868](https://github.com/rudderlabs/rudder-integrations-config/issues/2868)) ([faba176](https://github.com/rudderlabs/rudder-integrations-config/commit/faba1761daab20c17b7b44e1364efd5ec40b7b0a))

## [1.191.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.190.1...v1.191.0) (2026-10-26)


### Features

* add gated GAEC account and conversion pickers ([#2812](https://github.com/rudderlabs/rudder-integrations-config/issues/2812)) ([160a185](https://github.com/rudderlabs/rudder-integrations-config/commit/160a1850cacf0ccd031f373a1b25bae9df6c0db2))
* **custom-audience:** remove legacy inline authentication ([#2855](https://github.com/rudderlabs/rudder-integrations-config/issues/2855)) ([a11685b](https://github.com/rudderlabs/rudder-integrations-config/commit/a11685b01437989d85220511b2e12f73169d74b2))
* **gaoc:** add account and mapping lookups ([#2811](https://github.com/rudderlabs/rudder-integrations-config/issues/2811)) ([c4b7d58](https://github.com/rudderlabs/rudder-integrations-config/commit/c4b7d584a206b9848e8de00aa3d5dafda37cc891))
* **openai-ads:** add hashing configuration toggle ([#2864](https://github.com/rudderlabs/rudder-integrations-config/issues/2864)) ([39667f8](https://github.com/rudderlabs/rudder-integrations-config/commit/39667f8bf773cc5a1b57c5a06dd0b877f750fe30))
* **pushwoosh:** add pushwoosh destination definition ([#2809](https://github.com/rudderlabs/rudder-integrations-config/issues/2809)) ([3c08b20](https://github.com/rudderlabs/rudder-integrations-config/commit/3c08b207a16a7fac3912b5944a0bcb07e6ec34b8))


### Bug Fixes

* **ci:** correct destination constants SHA lookup ([#2853](https://github.com/rudderlabs/rudder-integrations-config/issues/2853)) ([7bc7387](https://github.com/rudderlabs/rudder-integrations-config/commit/7bc73879c08fa1b67b846ca50bb79c0011b793a2))
* **ci:** use GitHub token for housekeeping ([#2857](https://github.com/rudderlabs/rudder-integrations-config/issues/2857)) ([6c47a9d](https://github.com/rudderlabs/rudder-integrations-config/commit/6c47a9dc013b839e0d76d6a3a438ccfc4263c232))
* **pushwoosh:** show consent settings instead of empty settings group ([#2862](https://github.com/rudderlabs/rudder-integrations-config/issues/2862)) ([6a01eb8](https://github.com/rudderlabs/rudder-integrations-config/commit/6a01eb8e2a0b317d24c3938dcf0a63a896244832))


### Miscellaneous

* **deps-dev:** bump @babel/core from 7.21.3 to 7.29.7 ([#2858](https://github.com/rudderlabs/rudder-integrations-config/issues/2858)) ([c6e0659](https://github.com/rudderlabs/rudder-integrations-config/commit/c6e0659f9ba803bb77724a73efc12d35d9ee3104))
* **deps-dev:** bump browserslist from 4.23.3 to 4.29.3 ([#2842](https://github.com/rudderlabs/rudder-integrations-config/issues/2842)) ([7087b1a](https://github.com/rudderlabs/rudder-integrations-config/commit/7087b1af225f0f77460597fa4cf99e25249d8270))
* **deps-dev:** bump picomatch from 2.3.1 to 2.3.2 ([#2859](https://github.com/rudderlabs/rudder-integrations-config/issues/2859)) ([2232325](https://github.com/rudderlabs/rudder-integrations-config/commit/2232325ff9e0ee0828819f52b8afe1dfe3a8ab75))
* **deps:** bump actions/stale from 10.4.0 to 11.0.0 ([#2787](https://github.com/rudderlabs/rudder-integrations-config/issues/2787)) ([99d3c7d](https://github.com/rudderlabs/rudder-integrations-config/commit/99d3c7d8d1bd388b7fe632f6f2d80c5612b0ebfa))
* **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([#2867](https://github.com/rudderlabs/rudder-integrations-config/issues/2867)) ([b307da5](https://github.com/rudderlabs/rudder-integrations-config/commit/b307da542a5a23d36e831b0da396651e1c06bc11))
* **pushwoosh:** gate destination behind feature flag ([#2861](https://github.com/rudderlabs/rudder-integrations-config/issues/2861)) ([444607b](https://github.com/rudderlabs/rudder-integrations-config/commit/444607b424bb0222eb483f05742b3b88128ea407))

## [1.190.1](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.190.0...v1.190.1) (2026-10-20)


### Bug Fixes

* **tiktok-ads-offline-events:** remove unsupported lead event ([#2851](https://github.com/rudderlabs/rudder-integrations-config/issues/2851)) ([ffbd278](https://github.com/rudderlabs/rudder-integrations-config/commit/ffbd278d7d6a2a12968868efdc7389fd29a44fc0))

## [1.190.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.189.0...v1.190.0) (2026-10-20)


### Features

* add Custom Activation auth account definitions ([#2827](https://github.com/rudderlabs/rudder-integrations-config/issues/2827)) ([79857eb](https://github.com/rudderlabs/rudder-integrations-config/commit/79857eb48eb3bf5fd109cba14044f758d147ef9e))

## [1.189.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.188.0...v1.189.0) (2026-10-20)


### Features

* **pinterest_audience:** unhide Pinterest Audience (ACT2-1194) ([#2848](https://github.com/rudderlabs/rudder-integrations-config/issues/2848)) ([ef0a663](https://github.com/rudderlabs/rudder-integrations-config/commit/ef0a663eacabb64eedbe8d7697901c8fa249c5ce))

## [1.188.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.187.0...v1.188.0) (2026-10-20)


### Features

* add Purchase and Lead to TikTok offline events ([#2840](https://github.com/rudderlabs/rudder-integrations-config/issues/2840)) ([ae016cd](https://github.com/rudderlabs/rudder-integrations-config/commit/ae016cd8d4f4e8a89b36608e6efcc2e92c57e94a))

## [1.187.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.186.1...v1.187.0) (2026-10-20)


### Features

* **marketo-audience:** add Marketo Audience destination definition ([#2836](https://github.com/rudderlabs/rudder-integrations-config/issues/2836)) ([4d1d4bd](https://github.com/rudderlabs/rudder-integrations-config/commit/4d1d4bdaa2a92740a5295d9f4b76c432bb60e214))
* **pinterest_audience:** choose the customer-list record format from the definition ([#2839](https://github.com/rudderlabs/rudder-integrations-config/issues/2839)) ([25fc071](https://github.com/rudderlabs/rudder-integrations-config/commit/25fc07198d59e6224dedf0868452a3c9e889f7b8))

## [1.186.1](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.186.0...v1.186.1) (2026-10-19)


### Miscellaneous

* **hs-audience:** remove display options hidden from db-config.json ([#2843](https://github.com/rudderlabs/rudder-integrations-config/issues/2843)) ([e0357af](https://github.com/rudderlabs/rudder-integrations-config/commit/e0357afe96b737ec0a4dcf7a6a6c5a4768b35b5a))

## [1.186.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.185.1...v1.186.0) (2026-10-16)


### Features

* add PINTEREST_AUDIENCE destination (hidden) and its OAuth account definition (ACT2-1194) ([#2835](https://github.com/rudderlabs/rudder-integrations-config/issues/2835)) ([ba01c7b](https://github.com/rudderlabs/rudder-integrations-config/commit/ba01c7be513278df405fea89a6f3a923402e405a))
* **google-ads:** add GARL account hierarchy picker ([#2810](https://github.com/rudderlabs/rudder-integrations-config/issues/2810)) ([1156c11](https://github.com/rudderlabs/rudder-integrations-config/commit/1156c1137b82dc69d0e647044971a76276de5f40))
* **hs-audience:** add HubSpot Audience destination definition ([#2798](https://github.com/rudderlabs/rudder-integrations-config/issues/2798)) ([175dbd4](https://github.com/rudderlabs/rudder-integrations-config/commit/175dbd46ee41d15dd89ba5bb0294d9e3ee172e84))
* **rokt:** add conversion event mappings ([#2834](https://github.com/rudderlabs/rudder-integrations-config/issues/2834)) ([8218c18](https://github.com/rudderlabs/rudder-integrations-config/commit/8218c181e2cc34b7ff78854db1d1c4b3358892b0))


### Miscellaneous

* **deps:** bump actions/setup-node from 7.0.0 to 7.1.0 ([#2832](https://github.com/rudderlabs/rudder-integrations-config/issues/2832)) ([68d8ef7](https://github.com/rudderlabs/rudder-integrations-config/commit/68d8ef786ce45f3b30bdea948161d205e3a7a706))
* **deps:** bump step-security/harden-runner from 2.21.1 to 2.22.1 ([#2831](https://github.com/rudderlabs/rudder-integrations-config/issues/2831)) ([93a0f7a](https://github.com/rudderlabs/rudder-integrations-config/commit/93a0f7af0c8fe416953a0ad5a374921eeb9a752c))


### Documentation

* **skills:** carry option-level featureFlag over in Form Builder V2 migrations ([#2806](https://github.com/rudderlabs/rudder-integrations-config/issues/2806)) ([fc13d63](https://github.com/rudderlabs/rudder-integrations-config/commit/fc13d6322d88f996ec327ad2a0f9a1125648045c))

## [1.185.1](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.185.0...v1.185.1) (2026-10-14)


### Bug Fixes

* **rokt:** remove account API endpoint setting ([#2826](https://github.com/rudderlabs/rudder-integrations-config/issues/2826)) ([f501e4e](https://github.com/rudderlabs/rudder-integrations-config/commit/f501e4ef7f03c114691c70c77091897b36439863))

## [1.185.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.184.0...v1.185.0) (2026-10-14)


### Features

* **gainsight_px_audience:** add Gainsight PX Audience destination and API-key account ([#2823](https://github.com/rudderlabs/rudder-integrations-config/issues/2823)) ([7751a33](https://github.com/rudderlabs/rudder-integrations-config/commit/7751a338dc6580c0371c09cc5740d452c761edb4))


### Bug Fixes

* **schema-generator:** add each required key once ([#2813](https://github.com/rudderlabs/rudder-integrations-config/issues/2813)) ([dfe98c5](https://github.com/rudderlabs/rudder-integrations-config/commit/dfe98c5de502a69b281bf6f0d5cdec4f9be5d52c))


### Miscellaneous

* **deps-dev:** bump @babel/plugin-transform-modules-systemjs from 7.20.11 to 7.29.8 ([#2824](https://github.com/rudderlabs/rudder-integrations-config/issues/2824)) ([7cc8443](https://github.com/rudderlabs/rudder-integrations-config/commit/7cc8443fe2b37dfb96af72bdb768874229a59109))
* **deps-dev:** bump brace-expansion from 1.1.12 to 1.1.21 ([#2819](https://github.com/rudderlabs/rudder-integrations-config/issues/2819)) ([2f71be8](https://github.com/rudderlabs/rudder-integrations-config/commit/2f71be829126475f2bef8cdadfe43e81c9aa809f))
* **deps-dev:** bump flatted from 3.2.7 to 3.4.4 ([#2816](https://github.com/rudderlabs/rudder-integrations-config/issues/2816)) ([704589e](https://github.com/rudderlabs/rudder-integrations-config/commit/704589ee81729af10b43b1d4d5bebc334ad48349))
* **deps-dev:** bump js-yaml from 3.14.2 to 3.15.2 ([#2821](https://github.com/rudderlabs/rudder-integrations-config/issues/2821)) ([65ef168](https://github.com/rudderlabs/rudder-integrations-config/commit/65ef168585f89a4911fc17f28e1bddbaa4ed914a))
* **deps-dev:** bump minimatch from 3.1.2 to 3.1.5 ([#2822](https://github.com/rudderlabs/rudder-integrations-config/issues/2822)) ([76eb6a3](https://github.com/rudderlabs/rudder-integrations-config/commit/76eb6a37fe37856520aac9fba1353976f12a19a0))
* **deps:** bump actions/setup-node from 6.4.0 to 7.0.0 ([#2789](https://github.com/rudderlabs/rudder-integrations-config/issues/2789)) ([25a1d39](https://github.com/rudderlabs/rudder-integrations-config/commit/25a1d39d0a7761e3eafb342407296d16ddb6ae7a))
* **deps:** bump codecov/codecov-action from 7.0.0 to 7.1.1 ([#2790](https://github.com/rudderlabs/rudder-integrations-config/issues/2790)) ([7bbab91](https://github.com/rudderlabs/rudder-integrations-config/commit/7bbab91599f6b178cacd7e19742fdd7ef000f772))
* **deps:** bump fast-uri from 3.1.0 to 3.1.8 ([#2825](https://github.com/rudderlabs/rudder-integrations-config/issues/2825)) ([ef7c6f7](https://github.com/rudderlabs/rudder-integrations-config/commit/ef7c6f7c47efa7d61e1eb9c792ca088253ea309d))
* **deps:** bump lodash and commitizen ([#2817](https://github.com/rudderlabs/rudder-integrations-config/issues/2817)) ([2252c2a](https://github.com/rudderlabs/rudder-integrations-config/commit/2252c2a3605aff139ce52b218978b00de0b8b80f))
* **deps:** bump serialize-javascript and terser-webpack-plugin ([#2820](https://github.com/rudderlabs/rudder-integrations-config/issues/2820)) ([2cc9548](https://github.com/rudderlabs/rudder-integrations-config/commit/2cc95486d039331cd6b92ed3640b6da8ed925f4c))


### Documentation

* **skills:** fold warehouse, icon and generator review learnings into bootstrap skill ([#2807](https://github.com/rudderlabs/rudder-integrations-config/issues/2807)) ([1c7f196](https://github.com/rudderlabs/rudder-integrations-config/commit/1c7f196f3a709728d147e0e6784c7db3d62c1884))

## [1.184.0](https://github.com/rudderlabs/rudder-integrations-config/compare/v1.183.0...v1.184.0) (2026-10-09)


### Features

* **microsoft-fabric:** add dynamic staging selectors ([#2799](https://github.com/rudderlabs/rudder-integrations-config/issues/2799)) ([ce71096](https://github.com/rudderlabs/rudder-integrations-config/commit/ce710960ec2f84f75216c964fc40926de41bd25d))
* **microsoft-fabric:** add warehouse destination definition ([#2774](https://github.com/rudderlabs/rudder-integrations-config/issues/2774)) ([aaef750](https://github.com/rudderlabs/rudder-integrations-config/commit/aaef750bdcc35c612809d0df1217f3c677629e79))


### Bug Fixes

* **hubspot:** mention service keys in access token help ([#2805](https://github.com/rudderlabs/rudder-integrations-config/issues/2805)) ([c098a15](https://github.com/rudderlabs/rudder-integrations-config/commit/c098a156d5a46913c3aaa00edd5cb50121283267))
* improve Microsoft Fabric setup copy ([#2800](https://github.com/rudderlabs/rudder-integrations-config/issues/2800)) ([ad90dc1](https://github.com/rudderlabs/rudder-integrations-config/commit/ad90dc190e69a9ba2c925ae59086e3f67e29b006))
* **microsoft-fabric:** remove misleading namespace default note ([#2801](https://github.com/rudderlabs/rudder-integrations-config/issues/2801)) ([bf866cc](https://github.com/rudderlabs/rudder-integrations-config/commit/bf866cc8191eef3ab01dc9fef9988ea7c621efaa))
* **rokt:** allow safe API endpoint path prefixes ([#2808](https://github.com/rudderlabs/rudder-integrations-config/issues/2808)) ([a1ebbc7](https://github.com/rudderlabs/rudder-integrations-config/commit/a1ebbc783903e60e9d3e51b60aad545abeb8809b))


### Miscellaneous

* dispatch secret path sync on secretKeys changes ([#2804](https://github.com/rudderlabs/rudder-integrations-config/issues/2804)) ([18653de](https://github.com/rudderlabs/rudder-integrations-config/commit/18653dec7bd05ff7486955d477956d2ce98e6fed))
* merge develop to main ([#2802](https://github.com/rudderlabs/rudder-integrations-config/issues/2802)) ([b96b348](https://github.com/rudderlabs/rudder-integrations-config/commit/b96b348e7d15f96bfe71205aedfac1ddb958eebc))
* migrate releases to release-please on main ([#2794](https://github.com/rudderlabs/rudder-integrations-config/issues/2794)) ([c998cb9](https://github.com/rudderlabs/rudder-integrations-config/commit/c998cb956b10589dcde53f6996d0578340766539))
* **release:** pull main into develop post release v1.183.0 ([#2797](https://github.com/rudderlabs/rudder-integrations-config/issues/2797)) ([4277012](https://github.com/rudderlabs/rudder-integrations-config/commit/42770121dda4344cd2624750fdc954a64aeec050))


### Documentation

* pin partner-owned endpoints and route net-new account destinations ([#2795](https://github.com/rudderlabs/rudder-integrations-config/issues/2795)) ([3b9c14c](https://github.com/rudderlabs/rudder-integrations-config/commit/3b9c14c1e7fe3b22fc45fade68c3c4585e266050))

## [1.183.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.182.0...v1.183.0) (2026-10-06)


### Features

* **clickhouse:** add the SOURCE_CLICKHOUSE account and gate the ClickHouse rETL source ([#2777](https://github.com/rudderlabs/rudder-config-schema/issues/2777)) ([d169c65](https://github.com/rudderlabs/rudder-config-schema/commit/d169c65301242e483f4eff3347d3a092735ec449))

## [1.182.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.181.0...v1.182.0) (2026-10-06)


### Features

* keep custom activation success responses for live events (ACT2-1032) ([d64e99a](https://github.com/rudderlabs/rudder-config-schema/commit/d64e99ae39a7787d99518ec71425854f9bb45758))
* keep custom activation success responses for live events (ACT2-1032) ([#2791](https://github.com/rudderlabs/rudder-config-schema/issues/2791)) ([a3f0186](https://github.com/rudderlabs/rudder-config-schema/commit/a3f0186eaee591e97b13240687414349b55344c0))
* make BigQuery Stream All Events public beta ([#2786](https://github.com/rudderlabs/rudder-config-schema/issues/2786)) ([f6766b2](https://github.com/rudderlabs/rudder-config-schema/commit/f6766b22330b3a6c09cd56f55fc44f496ddbcc12))
* promote OpenAI Ads destination to GA ([#2785](https://github.com/rudderlabs/rudder-config-schema/issues/2785)) ([8bce89c](https://github.com/rudderlabs/rudder-config-schema/commit/8bce89c8171493ff381b1933f410ea3cfc3db0c2))
* **rokt:** add destination and account definitions ([#2773](https://github.com/rudderlabs/rudder-config-schema/issues/2773)) ([198b0a4](https://github.com/rudderlabs/rudder-config-schema/commit/198b0a4cc79d7c3a0cf754c49c0ffdf0004aee3a))

## [1.181.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.180.0...v1.181.0) (2026-10-05)


### Features

* **customerio:** default web SDK version to v2 ([#2776](https://github.com/rudderlabs/rudder-config-schema/issues/2776)) ([7da9888](https://github.com/rudderlabs/rudder-config-schema/commit/7da98884ad5d47120bc946a7e19651969f6dae05))
* promote beta integrations to GA ([#2778](https://github.com/rudderlabs/rudder-config-schema/issues/2778)) ([374dd7a](https://github.com/rudderlabs/rudder-config-schema/commit/374dd7a91b3987740e12ad7cd36f26f1b9e8a886))

## [1.180.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.179.0...v1.180.0) (2026-09-29)


### Features

* point every definition at its icon with options.icon ([befb88c](https://github.com/rudderlabs/rudder-config-schema/commit/befb88cf56b8e06010e38eaaf6fe9b2bb6837838))
* point every definition at its icon with options.icon ([#2769](https://github.com/rudderlabs/rudder-config-schema/issues/2769)) ([1a74683](https://github.com/rudderlabs/rudder-config-schema/commit/1a74683f539ba859fb44561c71dcbb0e0009e2cb))
* **sources:** add BigQuery WIF account configuration ([#2759](https://github.com/rudderlabs/rudder-config-schema/issues/2759)) ([3b758a6](https://github.com/rudderlabs/rudder-config-schema/commit/3b758a6d829089144c8a41333af1b508e76f1fec))


### Bug Fixes

* **topsort:** transform at router ([#2763](https://github.com/rudderlabs/rudder-config-schema/issues/2763)) ([04ced55](https://github.com/rudderlabs/rudder-config-schema/commit/04ced55b6d024079e6ca9160b9bc580094206893))

## [1.179.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.178.0...v1.179.0) (2026-09-28)


### Features

* add Everflow destination configuration ([#2748](https://github.com/rudderlabs/rudder-config-schema/issues/2748)) ([e52b33f](https://github.com/rudderlabs/rudder-config-schema/commit/e52b33f72b9993f37560f1c82c5f53d6505ba7f3))
* **custom_audience:** make Custom Audience destination GA ([#2753](https://github.com/rudderlabs/rudder-config-schema/issues/2753)) ([7c55d24](https://github.com/rudderlabs/rudder-config-schema/commit/7c55d2449ff0b18d27c284055a5819d6a95e640b))
* **custom_audience:** rename display name to Custom Activation ([405ebf9](https://github.com/rudderlabs/rudder-config-schema/commit/405ebf972524a861949c64e22526b241d52c2cdc))
* **custom_audience:** rename display name to Custom Activation ([#2762](https://github.com/rudderlabs/rudder-config-schema/issues/2762)) ([ec670b3](https://github.com/rudderlabs/rudder-config-schema/commit/ec670b324ea2f98e702ec3dd0b1809ec02b394d6))
* **customerio:** add web SDK version, write key, anonymous in-app ([#2734](https://github.com/rudderlabs/rudder-config-schema/issues/2734)) ([7bdc1b7](https://github.com/rudderlabs/rudder-config-schema/commit/7bdc1b7713ce567c6aeaf9993abd9bfc70f25ddb))
* migrate google ads to form builder v2 ([#2745](https://github.com/rudderlabs/rudder-config-schema/issues/2745)) ([020a939](https://github.com/rudderlabs/rudder-config-schema/commit/020a939b34640519f30790ef274ea6d135917b0f))


### Bug Fixes

* **everflow:** correct verification token field note ([#2761](https://github.com/rudderlabs/rudder-config-schema/issues/2761)) ([1bc2b76](https://github.com/rudderlabs/rudder-config-schema/commit/1bc2b76958fb8bd90d583c12af7b1641336e23af))

## [1.178.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.177.0...v1.178.0) (2026-09-23)


### Features

* **custom_audience:** make Custom Audience destination GA ([#2753](https://github.com/rudderlabs/rudder-config-schema/issues/2753)) ([bb1c6d1](https://github.com/rudderlabs/rudder-config-schema/commit/bb1c6d1acb44d92c121a3ecbce3012d5e8b238d5))

## [1.177.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.176.1...v1.177.0) (2026-09-22)


### Features

* **bq:** add authentication method toggle for workload identity federation ([#2740](https://github.com/rudderlabs/rudder-config-schema/issues/2740)) ([0a61f58](https://github.com/rudderlabs/rudder-config-schema/commit/0a61f582b0b7815eae8d91893088f2328224fed2))
* migrate Campaign Manager 360 to form builder v2 ([#2728](https://github.com/rudderlabs/rudder-config-schema/issues/2728)) ([ae18f4e](https://github.com/rudderlabs/rudder-config-schema/commit/ae18f4eeb2082f6daab8dd1187ab02e1fee6494d))
* migrate DCM Floodlight to form builder v2 ([#2739](https://github.com/rudderlabs/rudder-config-schema/issues/2739)) ([2057926](https://github.com/rudderlabs/rudder-config-schema/commit/2057926739703e0104a46a286f860fb37912baf2))
* migrate google ads offline conversions to form builder v2 ([#2736](https://github.com/rudderlabs/rudder-config-schema/issues/2736)) ([54de3d4](https://github.com/rudderlabs/rudder-config-schema/commit/54de3d4aca23867ddf2a93d79993d9affa5c27d4))


### Bug Fixes

* move OpenAI Ads column and cleanup generator ([#2738](https://github.com/rudderlabs/rudder-config-schema/issues/2738)) ([e205589](https://github.com/rudderlabs/rudder-config-schema/commit/e205589911909fc4839d7bdb021da90bd33155e3))
* reorder OpenAI Ads event mapping settings ([#2742](https://github.com/rudderlabs/rudder-config-schema/issues/2742)) ([97b16a1](https://github.com/rudderlabs/rudder-config-schema/commit/97b16a1b3f60570562c9545dab07d6b969039587))
* update Salesforce OAuth account visibility ([#2744](https://github.com/rudderlabs/rudder-config-schema/issues/2744)) ([33810f9](https://github.com/rudderlabs/rudder-config-schema/commit/33810f93c3cb647bc9dbbebf12963576332fdd3a))
* validate event filtering destConfig placement ([#2715](https://github.com/rudderlabs/rudder-config-schema/issues/2715)) ([4d7d10b](https://github.com/rudderlabs/rudder-config-schema/commit/4d7d10b5510e1c45aa9edb0465601fd17384e523))

### [1.176.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.176.0...v1.176.1) (2026-09-15)


### Bug Fixes

* **openai_ads:** allow customEventName only when the mapped event is Custom ([#2723](https://github.com/rudderlabs/rudder-config-schema/issues/2723)) ([3659234](https://github.com/rudderlabs/rudder-config-schema/commit/3659234c0922fd130534aab676c46d568b670456))
* remove screen from openai ads web device events ([#2724](https://github.com/rudderlabs/rudder-config-schema/issues/2724)) ([60e7dde](https://github.com/rudderlabs/rudder-config-schema/commit/60e7dde40fe3eae42fec365e54a35ccc1d267140))

## [1.176.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.175.0...v1.176.0) (2026-09-09)


### Features

* add json paths config for gcs datalake ([#2707](https://github.com/rudderlabs/rudder-config-schema/issues/2707)) ([d77e572](https://github.com/rudderlabs/rudder-config-schema/commit/d77e57250d6bb432d1230f4a5cbe85ba3e2d1102))
* **sources:** add Redshift and Databricks source account definitions (AI-1370) ([#2718](https://github.com/rudderlabs/rudder-config-schema/issues/2718)) ([15df328](https://github.com/rudderlabs/rudder-config-schema/commit/15df3281a371eca27de2dad653034b93e1eacec0))


### Bug Fixes

* mark OpenAI Ads destination as beta ([#2720](https://github.com/rudderlabs/rudder-config-schema/issues/2720)) ([66dfa6c](https://github.com/rudderlabs/rudder-config-schema/commit/66dfa6c4727ba2f67fc6f205dc413102b0c0d4cb))
* move OpenAI Ads event filtering to default config ([#2714](https://github.com/rudderlabs/rudder-config-schema/issues/2714)) ([86ca5a5](https://github.com/rudderlabs/rudder-config-schema/commit/86ca5a56568e6fbc8623f9d245c2e86321c53caa))
* **slack:** carry dynamicCustomForm defaults into the generated schema ([#2713](https://github.com/rudderlabs/rudder-config-schema/issues/2713)) ([c0c1a79](https://github.com/rudderlabs/rudder-config-schema/commit/c0c1a799eb52166b14b29c1d590b9b8f12fb7d9f))

## [1.175.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.174.0...v1.175.0) (2026-09-07)


### Features

* add OpenAI Ads destination config ([#2704](https://github.com/rudderlabs/rudder-config-schema/issues/2704)) ([e5caba8](https://github.com/rudderlabs/rudder-config-schema/commit/e5caba8f13b3a31aeb5018023d13b2a56b46657f))
* default Customer.io API version to v2 ([#2705](https://github.com/rudderlabs/rudder-config-schema/issues/2705)) ([fce70cf](https://github.com/rudderlabs/rudder-config-schema/commit/fce70cf4cb5289934d0ab2b8ffa4154f26c3e3ed))
* make GAEC adjustment type generally available ([#2709](https://github.com/rudderlabs/rudder-config-schema/issues/2709)) ([48500e9](https://github.com/rudderlabs/rudder-config-schema/commit/48500e94ebc71056b094fb6a29c34243094c3c06))
* **sftp:** add SFTP source definition (INT-7063) ([#2706](https://github.com/rudderlabs/rudder-config-schema/issues/2706)) ([7a1fe06](https://github.com/rudderlabs/rudder-config-schema/commit/7a1fe06367490fc50b8be6743d8e3ca5d3df0866))


### Bug Fixes

* **iterable:** store event filtering keys flat like every other destination ([#2712](https://github.com/rudderlabs/rudder-config-schema/issues/2712)) ([54ff4ff](https://github.com/rudderlabs/rudder-config-schema/commit/54ff4ff3a0e72692008d0fdd5afc720dc1147127))

## [1.174.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.173.0...v1.174.0) (2026-08-31)


### Features

* **customerio:** enable visual mapper v2 ([#2692](https://github.com/rudderlabs/rudder-config-schema/issues/2692)) ([97abc93](https://github.com/rudderlabs/rudder-config-schema/commit/97abc932dcc6a7988f71002a18345f3d9e3eaf90))
* declare connectionMode in schema for confluent_cloud, bqstream and googlesheets (DEX-724) ([#2695](https://github.com/rudderlabs/rudder-config-schema/issues/2695)) ([b9cdb1d](https://github.com/rudderlabs/rudder-config-schema/commit/b9cdb1dd0fd3da7bc5eeeb7f940def353bd7cc4e))
* **reddit_audience:** add Reddit Audience destination and OAuth account definition ([#2694](https://github.com/rudderlabs/rudder-config-schema/issues/2694)) ([c3f6cfe](https://github.com/rudderlabs/rudder-config-schema/commit/c3f6cfe1f20a7ad3b74e6d322bf99b7bddb62c57))


### Bug Fixes

* **reddit_audience:** remove the Ad account ID field from the UI ([#2699](https://github.com/rudderlabs/rudder-config-schema/issues/2699)) ([d70a1c3](https://github.com/rudderlabs/rudder-config-schema/commit/d70a1c3cfe01a4d91426a0a21759107f810c9070))

## [1.173.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.172.0...v1.173.0) (2026-08-27)


### Features

* add customerio api version config ([#2661](https://github.com/rudderlabs/rudder-config-schema/issues/2661)) ([386d096](https://github.com/rudderlabs/rudder-config-schema/commit/386d0960b90babcf9fd99a7a0afe6525a1721788))
* expose ClickHouse JSON paths setting ([#2685](https://github.com/rudderlabs/rudder-config-schema/issues/2685)) ([de5e201](https://github.com/rudderlabs/rudder-config-schema/commit/de5e201dc46242c9f4fd4082dd6f41b2fdafa733))
* **googleads:** restore dynamicRemarketing in schema (DEX-688) ([#2671](https://github.com/rudderlabs/rudder-config-schema/issues/2671)) ([4267376](https://github.com/rudderlabs/rudder-config-schema/commit/42673767eeacff1b7a7d2d2d23680574c9c66244))
* **kafka:** declare multi-topic routing keys in schema (DEX-682) ([#2668](https://github.com/rudderlabs/rudder-config-schema/issues/2668)) ([31fdb51](https://github.com/rudderlabs/rudder-config-schema/commit/31fdb510d77a6c09bca8417718fd17c24a411907))
* **mp:** restore the service account fields in schema (DEX-687) ([#2670](https://github.com/rudderlabs/rudder-config-schema/issues/2670)) ([815c46e](https://github.com/rudderlabs/rudder-config-schema/commit/815c46e9a10104cbdf1008f5e53db265e2c7d104))
* **test_destination:** five majors exercising distinct breaking changes ([#2673](https://github.com/rudderlabs/rudder-config-schema/issues/2673)) ([6b30539](https://github.com/rudderlabs/rudder-config-schema/commit/6b30539f7a03b6976559aaf63be4f7aadb71c271))


### Bug Fixes

* remove legacy HubSpot API key auth option ([#2663](https://github.com/rudderlabs/rudder-config-schema/issues/2663)) ([97159a9](https://github.com/rudderlabs/rudder-config-schema/commit/97159a933df25ca7bbe0ce579c13154f36a87992))
* restrict event name for blocking quantifier groups ([#2672](https://github.com/rudderlabs/rudder-config-schema/issues/2672)) ([68da76b](https://github.com/rudderlabs/rudder-config-schema/commit/68da76b1810b05845cf1dc6f65eaa8e4f91cdb23))

## [1.172.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.171.0...v1.172.0) (2026-08-19)


### Features

* add salesforce oauth v2 account definition and deprecate v1 ([#2644](https://github.com/rudderlabs/rudder-config-schema/issues/2644)) ([15ef6dd](https://github.com/rudderlabs/rudder-config-schema/commit/15ef6dd42b4dbffe4160433bc97e357438d31b40))
* **device-mode:** declare legacy device-mode keys in schema (DEX-681) ([#2666](https://github.com/rudderlabs/rudder-config-schema/issues/2666)) ([1a7ffb2](https://github.com/rudderlabs/rudder-config-schema/commit/1a7ffb2c7ea04fef15ac39892c40dccb55aa1798))
* enable delivered-with-warnings for braze, beta tag and includeKeys for ecommerce ([#2667](https://github.com/rudderlabs/rudder-config-schema/issues/2667)) ([bb0be8f](https://github.com/rudderlabs/rudder-config-schema/commit/bb0be8fe9bbe2343c04bc6448afe5d6f17e1e7b1))
* **googlesheets:** declare credentials, sheetId, sheetName and eventKeyMap in schema ([#2648](https://github.com/rudderlabs/rudder-config-schema/issues/2648)) ([e5aa41c](https://github.com/rudderlabs/rudder-config-schema/commit/e5aa41c63752e3550dbe6e434f6dfc22f0d6cd5c))
* **qualtrics:** declare defaultConfig keys in schema (DEX-672) ([#2658](https://github.com/rudderlabs/rudder-config-schema/issues/2658)) ([d389c25](https://github.com/rudderlabs/rudder-config-schema/commit/d389c25913f23f5c741e880edcd389f60f1e64f4))
* **warehouse:** declare allowUsersContextTraits and underscoreDivideNumbers in schema (DEX-667) ([#2647](https://github.com/rudderlabs/rudder-config-schema/issues/2647)) ([f2fc97e](https://github.com/rudderlabs/rudder-config-schema/commit/f2fc97ec09db678d6190958650dc9e62c0779a81))


### Bug Fixes

* **hubspot:** remove flat rsEventName, hubspotEventName and eventProperties from db-config (DEX-678) ([#2664](https://github.com/rudderlabs/rudder-config-schema/issues/2664)) ([6d567f4](https://github.com/rudderlabs/rudder-config-schema/commit/6d567f4e0950846dc15c609a09a4244007da0c21))
* **s3_datalake:** remove excludeWindow from db-config (DEX-679) ([#2665](https://github.com/rudderlabs/rudder-config-schema/issues/2665)) ([c20d764](https://github.com/rudderlabs/rudder-config-schema/commit/c20d764d7938ebf4726a715728799f6b3d0294a0))

## [1.171.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.170.0...v1.171.0) (2026-08-18)


### Features

* add clevertap android kotlin device mode ([#2636](https://github.com/rudderlabs/rudder-config-schema/issues/2636)) ([02f35a5](https://github.com/rudderlabs/rudder-config-schema/commit/02f35a5f00e59078e1ee685860dfff37488f3826))
* enable braze ecommerce option for device mode sources ([#2641](https://github.com/rudderlabs/rudder-config-schema/issues/2641)) ([211b7a4](https://github.com/rudderlabs/rudder-config-schema/commit/211b7a4e5c740cfefb4629e494467f2dbb853d56))
* enable CleverTap device mode for Swift SDK ([#2637](https://github.com/rudderlabs/rudder-config-schema/issues/2637)) ([fcb8a4b](https://github.com/rudderlabs/rudder-config-schema/commit/fcb8a4b3eab29187a7078de3249ec89d9d40c0a1))


### Bug Fixes

* **braze:** require restApiKey for cloud and warehouse connection modes ([#2645](https://github.com/rudderlabs/rudder-config-schema/issues/2645)) ([0c91304](https://github.com/rudderlabs/rudder-config-schema/commit/0c91304855b9395ddf9e041d272f84c66f44f9ff))

## [1.170.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.169.0...v1.170.0) (2026-08-05)


### Features

* add 10-minute warehouse sync option ([#2627](https://github.com/rudderlabs/rudder-config-schema/issues/2627)) ([5fe174f](https://github.com/rudderlabs/rudder-config-schema/commit/5fe174fcb2a16a2c0adb0b481304f34549389828))
* add S3 Datalake time window layout UI config ([#2626](https://github.com/rudderlabs/rudder-config-schema/issues/2626)) ([8a1adbc](https://github.com/rudderlabs/rudder-config-schema/commit/8a1adbc56350315bce2b5e4b00d84ff91d099666))
* add SOURCE_POSTGRES and SOURCE_SNOWFLAKE account definitions ([#2624](https://github.com/rudderlabs/rudder-config-schema/issues/2624)) ([46944a8](https://github.com/rudderlabs/rudder-config-schema/commit/46944a899f7d267d55c3162998e873a1af9b9391))


### Bug Fixes

* increase http webhook bearer token limit ([#2625](https://github.com/rudderlabs/rudder-config-schema/issues/2625)) ([670c450](https://github.com/rudderlabs/rudder-config-schema/commit/670c450233d690bf113d03cb13395427c6644736))

## [1.169.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.168.0...v1.169.0) (2026-07-30)


### Features

* **braze_audience:** add BRAZE_AUDIENCE destination and account defs ([b379aa3](https://github.com/rudderlabs/rudder-config-schema/commit/b379aa36b62f0c08f871ad690f003c041bf9ed42))
* **braze_audience:** add BRAZE_AUDIENCE destination and account defs ([#2613](https://github.com/rudderlabs/rudder-config-schema/issues/2613)) ([888677c](https://github.com/rudderlabs/rudder-config-schema/commit/888677ca485cfffcdd721d8a997b36e7cfbe8363))


### Bug Fixes

* **braze_audience:** clarify REST API key permission note ([3d0d7b1](https://github.com/rudderlabs/rudder-config-schema/commit/3d0d7b17dc3ccca1466d2a70ed12752c7497d695))
* **braze_audience:** drop legacy templated-secret pattern ([b580a7e](https://github.com/rudderlabs/rudder-config-schema/commit/b580a7e26def6f81287dd63f14984e86b162064f))
* **braze_audience:** gate Directory visibility behind DG audiences flag ([b34dd29](https://github.com/rudderlabs/rudder-config-schema/commit/b34dd29bc3a6d75fdab3aab6f0ab42b59acb22bc))
* **braze_audience:** set isAudienceSupported for Audiences Next ([098be0d](https://github.com/rudderlabs/rudder-config-schema/commit/098be0dc7b5ff7c4fb7a5bb70a0034fe8c49e1fc))

## [1.168.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.167.0...v1.168.0) (2026-07-29)


### Features

* introduce supportsDeliveredWithWarnings flag to gate warning feature ([#2607](https://github.com/rudderlabs/rudder-config-schema/issues/2607)) ([e00b0c7](https://github.com/rudderlabs/rudder-config-schema/commit/e00b0c75a219010824c4c6739ed5c133a72eeef8))


### Bug Fixes

* default Amplitude Browser SDK to v2 ([#2602](https://github.com/rudderlabs/rudder-config-schema/issues/2602)) ([1d9ab17](https://github.com/rudderlabs/rudder-config-schema/commit/1d9ab1792dc0898d490bc3337a9f99b9fbe092a0))

## [1.167.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.166.0...v1.167.0) (2026-07-24)


### Features

* add Heap data residency config ([#2608](https://github.com/rudderlabs/rudder-config-schema/issues/2608)) ([b0c38c6](https://github.com/rudderlabs/rudder-config-schema/commit/b0c38c6492ef3fcb1b4839f01149371f09bd7752))

## [1.166.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.165.1...v1.166.0) (2026-07-21)


### Features

* add amplitude v2 autocapture toggles ([#2563](https://github.com/rudderlabs/rudder-config-schema/issues/2563)) ([4838181](https://github.com/rudderlabs/rudder-config-schema/commit/483818107cd5095d601379ed4d18c1f91598b84a))
* **data-retention:** storage account definitions (S3/GCS/Azure/MinIO) ([#2584](https://github.com/rudderlabs/rudder-config-schema/issues/2584)) ([a9f9586](https://github.com/rudderlabs/rudder-config-schema/commit/a9f9586181bf8f803db8ac5ce4fa7ba003adc116))
* gate 5/15-min warehouse sync options behind AMP_enable-high-granularity-wh-syncs ([#2603](https://github.com/rudderlabs/rudder-config-schema/issues/2603)) ([70f9470](https://github.com/rudderlabs/rudder-config-schema/commit/70f94705117ef32a1e8bf6aa9682a9b927102512))
* **tiktok_audience:** add audienceActivation metadata ([#2519](https://github.com/rudderlabs/rudder-config-schema/issues/2519)) ([631b459](https://github.com/rudderlabs/rudder-config-schema/commit/631b4595f8934e6088b84f9f1884bc855732390f))

### [1.165.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.165.0...v1.165.1) (2026-07-14)


### Bug Fixes

* **customerio:** unmark apiKey as secret in UI config ([#2594](https://github.com/rudderlabs/rudder-config-schema/issues/2594)) ([6b811b1](https://github.com/rudderlabs/rudder-config-schema/commit/6b811b19bc5b6eaf79146afbda8ac80d9cbf7615))

## [1.165.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.164.0...v1.165.0) (2026-07-06)


### Features

* support deltalake azure hierarchical namespace config ([#2540](https://github.com/rudderlabs/rudder-config-schema/issues/2540)) ([0deec58](https://github.com/rudderlabs/rudder-config-schema/commit/0deec58a0b05033df9ac8cfae0fbccaaae2a9620))


### Bug Fixes

* restore legacy audience support for vdm v2 destinations ([#2585](https://github.com/rudderlabs/rudder-config-schema/issues/2585)) ([28822fe](https://github.com/rudderlabs/rudder-config-schema/commit/28822fef68da0e979e8fd0f4aa60a106828e12d9))

## [1.164.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.163.0...v1.164.0) (2026-07-01)


### Features

* add useEcommerceRecommendedEvents config for Braze (INT-6465) ([#2511](https://github.com/rudderlabs/rudder-config-schema/issues/2511)) ([b4232c5](https://github.com/rudderlabs/rudder-config-schema/commit/b4232c5a5683e032ecc49297fd2ad809b28184d1))
* **braze:** add feature flag to hide the recommendedEcommerce option ([#2582](https://github.com/rudderlabs/rudder-config-schema/issues/2582)) ([0452d13](https://github.com/rudderlabs/rudder-config-schema/commit/0452d1378b556d49399a88abb3db2f7788a1b599))
* **schema-generator:** generate required constraints from ui-config [SDK-4965] ([#2562](https://github.com/rudderlabs/rudder-config-schema/issues/2562)) ([78e6208](https://github.com/rudderlabs/rudder-config-schema/commit/78e6208344ab3828bc03aa92d398b2e1181c51ab))


### Bug Fixes

* rename apiKey to destinationKey and update setup note ([#2564](https://github.com/rudderlabs/rudder-config-schema/issues/2564)) ([e879375](https://github.com/rudderlabs/rudder-config-schema/commit/e87937509122ed301e04c639a6df8e65e77836be))

## [1.163.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.162.0...v1.163.0) (2026-06-25)


### Features

* **customerio:** add record event type and syncBehaviours for VDM v2 ([#2544](https://github.com/rudderlabs/rudder-config-schema/issues/2544)) ([dc7e671](https://github.com/rudderlabs/rudder-config-schema/commit/dc7e6713e88e4fc8ca1a76507681038e3495516b))


### Bug Fixes

* align Braze prerequisite connection modes ([#2571](https://github.com/rudderlabs/rudder-config-schema/issues/2571)) ([d972474](https://github.com/rudderlabs/rudder-config-schema/commit/d972474d3998215d9988f877a8aacab8b3d6bc86))

## [1.162.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.161.1...v1.162.0) (2026-06-25)


### Features

* add visibility gating schema ([#2551](https://github.com/rudderlabs/rudder-config-schema/issues/2551)) ([1add317](https://github.com/rudderlabs/rudder-config-schema/commit/1add317d1af5a48c54742b21cb785caeec3ff02f))
* **bigquery:** rETL BigQuery source account management (DEX-374, APL-399, APL-398) ([#2522](https://github.com/rudderlabs/rudder-config-schema/issues/2522)) ([8e68f3c](https://github.com/rudderlabs/rudder-config-schema/commit/8e68f3c8a742b110870e62f03b259b2871b107f3))
* enable visual mapper v2 for VDM v2 GA destinations ([#2555](https://github.com/rudderlabs/rudder-config-schema/issues/2555)) ([d4c2d33](https://github.com/rudderlabs/rudder-config-schema/commit/d4c2d3392953a8ee73014acc0f1220f1036f4b2a))
* **klaviyo:** add v3 api version option to destination config ([#2524](https://github.com/rudderlabs/rudder-config-schema/issues/2524)) ([03a498b](https://github.com/rudderlabs/rudder-config-schema/commit/03a498b49e1c01f11ea5c4a48f93f9bff938b680))
* migrate integration hidden gates ([#2565](https://github.com/rudderlabs/rudder-config-schema/issues/2565)) ([bf0cfb5](https://github.com/rudderlabs/rudder-config-schema/commit/bf0cfb5b06422f30bc5cb4b6ecc6ddb0edffc2d0))
* **test_destination:** add dev-only feature-flagged test destination (v1) [INT-6492] ([#2559](https://github.com/rudderlabs/rudder-config-schema/issues/2559)) ([ccdf276](https://github.com/rudderlabs/rudder-config-schema/commit/ccdf2768058fafd7650da697ae0b0219064a2bc5))


### Bug Fixes

* (bigquery) SOURCE_BIGQUERY account option 'projectId' → 'project' ([#2569](https://github.com/rudderlabs/rudder-config-schema/issues/2569)) ([6befb42](https://github.com/rudderlabs/rudder-config-schema/commit/6befb42b83b90845a1aecfe35b1f6e807fbf0aff))

### [1.161.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.161.0...v1.161.1) (2026-06-24)


### Bug Fixes

* bq stream all events docs url ([#2566](https://github.com/rudderlabs/rudder-config-schema/issues/2566)) ([635332e](https://github.com/rudderlabs/rudder-config-schema/commit/635332e39c378e43b8ce5f5262f08f7ea003ec8b))

## [1.161.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.160.1...v1.161.0) (2026-06-22)


### Features

* **bigquery:** rETL BigQuery source account management (DEX-374, APL-399, APL-398) ([#2522](https://github.com/rudderlabs/rudder-config-schema/issues/2522)) ([8e68f3c](https://github.com/rudderlabs/rudder-config-schema/commit/8e68f3c8a742b110870e62f03b259b2871b107f3))
* **klaviyo:** add v3 api version option to destination config ([#2524](https://github.com/rudderlabs/rudder-config-schema/issues/2524)) ([03a498b](https://github.com/rudderlabs/rudder-config-schema/commit/03a498b49e1c01f11ea5c4a48f93f9bff938b680))

### [1.160.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.160.0...v1.160.1) (2026-06-18)


### Bug Fixes

* ignore version/versions fields in destination deploy diff ([#2550](https://github.com/rudderlabs/rudder-config-schema/issues/2550)) ([7cd96b1](https://github.com/rudderlabs/rudder-config-schema/commit/7cd96b1acba1be1f5d2955b642ed304b97a14e00))
* restore FBLA native hidden gate ([#2549](https://github.com/rudderlabs/rudder-config-schema/issues/2549)) ([8168cbe](https://github.com/rudderlabs/rudder-config-schema/commit/8168cbe917e6b7f65f3d516f918dda41ddcf3f52))

## [1.160.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.159.1...v1.160.0) (2026-06-17)


### Features

* add BigQuery Stream All Events destination definition ([#2502](https://github.com/rudderlabs/rudder-config-schema/issues/2502)) ([9af1c99](https://github.com/rudderlabs/rudder-config-schema/commit/9af1c99ab8f7caad1cbcdfd309c2f14244f40daa))
* add destination version metadata backfill and archive emission ([#2521](https://github.com/rudderlabs/rudder-config-schema/issues/2521)) ([d4e7cba](https://github.com/rudderlabs/rudder-config-schema/commit/d4e7cba45fec26c00b4bb58733d26ffcf744ec3d))


### Bug Fixes

* **am:** gate trackNewCampaigns on sdkVersion web condition ([#2541](https://github.com/rudderlabs/rudder-config-schema/issues/2541)) ([98e1181](https://github.com/rudderlabs/rudder-config-schema/commit/98e118136e4858cb06dd6115cbda2ea931b56194))

### [1.159.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.159.0...v1.159.1) (2026-06-12)

## [1.159.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.158.0...v1.159.0) (2026-06-12)


### Features

* add Amplitude SDK version selector ([#2513](https://github.com/rudderlabs/rudder-config-schema/issues/2513)) ([9319086](https://github.com/rudderlabs/rudder-config-schema/commit/93190860e11039d68507f0e575686da73a107f14))

## [1.158.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.157.0...v1.158.0) (2026-06-10)


### Features

* **accounts:** plumb displayOptions field for account definitions ([#2520](https://github.com/rudderlabs/rudder-config-schema/issues/2520)) ([888b0ce](https://github.com/rudderlabs/rudder-config-schema/commit/888b0ce317b08ddeb4b2b0498a24f851e7cf7e8c))
* **garl:** add Data Manager OAuth account definition ([#2515](https://github.com/rudderlabs/rudder-config-schema/issues/2515)) ([c98c602](https://github.com/rudderlabs/rudder-config-schema/commit/c98c602489b63e066c9bce91c641781ff25c9a21))

## [1.157.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.156.0...v1.157.0) (2026-06-04)


### Features

* enable RN device mode support for Sprig destination ([#2507](https://github.com/rudderlabs/rudder-config-schema/issues/2507)) ([2b8a308](https://github.com/rudderlabs/rudder-config-schema/commit/2b8a308a6c6dd2a528fff94eb35783eb8bae2e05))
* **iterable-audience:** add Iterable Audience destination configuration ([#2499](https://github.com/rudderlabs/rudder-config-schema/issues/2499)) ([ed342a1](https://github.com/rudderlabs/rudder-config-schema/commit/ed342a1bac59ef67114575898bbeca1110b8fb66))
* **survicate:** add Survicate cloud mode destination ([#2480](https://github.com/rudderlabs/rudder-config-schema/issues/2480)) ([f7f85a0](https://github.com/rudderlabs/rudder-config-schema/commit/f7f85a0e76217aed15aea660bfa5f75eeddb08e6))

## [1.156.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.155.0...v1.156.0) (2026-06-02)


### Features

* add sdkBaseUrl to googleads destination config ([#2476](https://github.com/rudderlabs/rudder-config-schema/issues/2476)) ([92bed2c](https://github.com/rudderlabs/rudder-config-schema/commit/92bed2c71b423902d4ab20a67f8e530fcd010fa6))
* **custom_audience:** add useInsertConfig toggle and require all actions ([#2501](https://github.com/rudderlabs/rudder-config-schema/issues/2501)) ([0a3cfe0](https://github.com/rudderlabs/rudder-config-schema/commit/0a3cfe01a83de850bdc32218b2e66039d98adc79))
* enforce unique consent providers in integrations schema ([#2505](https://github.com/rudderlabs/rudder-config-schema/issues/2505)) ([583c06a](https://github.com/rudderlabs/rudder-config-schema/commit/583c06aa27898aa85016a5f0098734e046cb6ee3))
* onboard custom audience destination ([#2478](https://github.com/rudderlabs/rudder-config-schema/issues/2478)) ([379721f](https://github.com/rudderlabs/rudder-config-schema/commit/379721fff92521a53f9d2d62760e31be7daeb80d))


### Bug Fixes

* lowercase custom audience action keys ([#2498](https://github.com/rudderlabs/rudder-config-schema/issues/2498)) ([6ca954d](https://github.com/rudderlabs/rudder-config-schema/commit/6ca954d3a2c18ea014aacffb3393c2ba55d7ac69))
* restrict localhost in place of baseURL ([#2500](https://github.com/rudderlabs/rudder-config-schema/issues/2500)) ([2965c46](https://github.com/rudderlabs/rudder-config-schema/commit/2965c462177703796a1e3e818ddc45f95742b765))

## [1.155.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.154.0...v1.155.0) (2026-05-22)


### Features

* **audienceActivation:** add audienceActivation metadata for FB Cust… ([#2493](https://github.com/rudderlabs/rudder-config-schema/issues/2493)) ([0c905ea](https://github.com/rudderlabs/rudder-config-schema/commit/0c905eaa0c32e9a699a2a2caf4e12637ddc071f6))

## [1.154.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.153.0...v1.154.0) (2026-05-19)


### Features

* **clickhouse:** add quarter partition type support ([#2483](https://github.com/rudderlabs/rudder-config-schema/issues/2483)) ([a8ff6f0](https://github.com/rudderlabs/rudder-config-schema/commit/a8ff6f052fa74b41ceddc6f7b58498c51b0d42de))

## [1.153.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.152.0...v1.153.0) (2026-05-18)


### Features

* add clickhouse partition type destination setting ([#2471](https://github.com/rudderlabs/rudder-config-schema/issues/2471)) ([e5d251c](https://github.com/rudderlabs/rudder-config-schema/commit/e5d251cab7ee55f3caa216b3e219f463e62b6475))


### Bug Fixes

* mark token as non secret for mixpanel ([#2474](https://github.com/rudderlabs/rudder-config-schema/issues/2474)) ([6fc14f6](https://github.com/rudderlabs/rudder-config-schema/commit/6fc14f6ea6d8e471c74aba93a038070da54c8015))

## [1.152.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.151.0...v1.152.0) (2026-04-30)


### Features

* **sprig:** add device mode support for androidKotlin and iosSwift ([#2466](https://github.com/rudderlabs/rudder-config-schema/issues/2466)) ([a3353c7](https://github.com/rudderlabs/rudder-config-schema/commit/a3353c79a0795ac41327a3894ed9d4417f35ea93))

## [1.151.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.150.1...v1.151.0) (2026-04-29)


### Features

* **lotame_mobile:** deprecate lotame mobile destination ([#2444](https://github.com/rudderlabs/rudder-config-schema/issues/2444)) ([e268a87](https://github.com/rudderlabs/rudder-config-schema/commit/e268a87d73a6fdda0da6c59d552734c078d35943))


### Bug Fixes

* update deployToDB script to consider options deletion as an update ([#2464](https://github.com/rudderlabs/rudder-config-schema/issues/2464)) ([b21d276](https://github.com/rudderlabs/rudder-config-schema/commit/b21d27660614859bedca72ce6227f9cbb48cf3f5))

### [1.150.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.150.0...v1.150.1) (2026-04-24)

## [1.150.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.149.1...v1.150.0) (2026-04-20)


### Features

* add new region and datacenters to Moengage ([#2455](https://github.com/rudderlabs/rudder-config-schema/issues/2455)) ([54296be](https://github.com/rudderlabs/rudder-config-schema/commit/54296be222481d9bd026eadd6cd2ea69de5135c2))

### [1.149.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.149.0...v1.149.1) (2026-04-10)


### Bug Fixes

* workspace config not returning secret fields for fb_custom_audience ([#2445](https://github.com/rudderlabs/rudder-config-schema/issues/2445)) ([5ebd934](https://github.com/rudderlabs/rudder-config-schema/commit/5ebd934638aba2b06b9555d08a9c28f4b9b6d73e))

## [1.149.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.148.2...v1.149.0) (2026-04-07)


### Features

* **braze:** remove feature flag for platform-specific API keys ([#2297](https://github.com/rudderlabs/rudder-config-schema/issues/2297)) ([4559743](https://github.com/rudderlabs/rudder-config-schema/commit/45597439e30339d1d092c424dfa135e07719e352))
* **fb_custom_audience:** replace adAccountId text input with dynamic dropdown ([#2381](https://github.com/rudderlabs/rudder-config-schema/issues/2381)) ([7327653](https://github.com/rudderlabs/rudder-config-schema/commit/7327653b5d48ac551b02a3dd0e704cdfe1d7d6e8))


### Bug Fixes

* **http:** propertiesMapping.to rejects valid JSONPath with special chars in bracket notation ([#2421](https://github.com/rudderlabs/rudder-config-schema/issues/2421)) ([09d9fc0](https://github.com/rudderlabs/rudder-config-schema/commit/09d9fc0ae94d5020d4cf077d8583f3b5bea47454))
* sync behaviour for linkedin audience ([#2417](https://github.com/rudderlabs/rudder-config-schema/issues/2417)) ([eb09148](https://github.com/rudderlabs/rudder-config-schema/commit/eb09148d66824eda461bd33082347cf7fed5e635))
* update supported connection modes for LinkedIn Insight Tag destination ([#2412](https://github.com/rudderlabs/rudder-config-schema/issues/2412)) ([b3f3573](https://github.com/rudderlabs/rudder-config-schema/commit/b3f3573fc6cac945c61d5d17db3516e4aa3913b0))
* **vuln:** remediate GHA script injection ([#2419](https://github.com/rudderlabs/rudder-config-schema/issues/2419)) ([7a1ee2e](https://github.com/rudderlabs/rudder-config-schema/commit/7a1ee2e082dbbe574508ef659b3379e6ddc822c1))

### [1.148.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.148.1...v1.148.2) (2026-04-06)


### Bug Fixes

* tiktok audience accounts ([#2433](https://github.com/rudderlabs/rudder-config-schema/issues/2433)) ([94689fd](https://github.com/rudderlabs/rudder-config-schema/commit/94689fde8dd11fbd37034fc2dc8633f70925338f))

### [1.148.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.148.0...v1.148.1) (2026-04-01)


### Bug Fixes

* remove unsupported cloud mode from device-only destinations ([#2427](https://github.com/rudderlabs/rudder-config-schema/issues/2427)) ([265b81c](https://github.com/rudderlabs/rudder-config-schema/commit/265b81cd0c788f10ef9be4fa693e3c48605db057))
* **sources:** merge duplicate ReactNative source directories ([#2426](https://github.com/rudderlabs/rudder-config-schema/issues/2426)) ([fcbc157](https://github.com/rudderlabs/rudder-config-schema/commit/fcbc15758774eb058730790f2b19e4e057d96952))

## [1.148.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.147.1...v1.148.0) (2026-03-24)


### Features

* **fb_custom_audience:** add accounts framework support ([#2363](https://github.com/rudderlabs/rudder-config-schema/issues/2363)) ([ce85088](https://github.com/rudderlabs/rudder-config-schema/commit/ce8508896cd3a3a3ed904e140f69e2c5d8cab2e2))
* **fb_custom_audience:** migrate appSecret to accounts framework ([#2399](https://github.com/rudderlabs/rudder-config-schema/issues/2399)) ([4a66988](https://github.com/rudderlabs/rudder-config-schema/commit/4a66988ec0fdab8470d41943c3337f3ffe13cc12))
* **google_adwords_remarketing_lists:** replace customerId textInput with dynamic dropdown ([#2408](https://github.com/rudderlabs/rudder-config-schema/issues/2408)) ([32cb021](https://github.com/rudderlabs/rudder-config-schema/commit/32cb021a7677f115a84dcc8a35986a8706f64757))
* linkedin audience accounts and consent management ([#2414](https://github.com/rudderlabs/rudder-config-schema/issues/2414)) ([7e714ac](https://github.com/rudderlabs/rudder-config-schema/commit/7e714aca99571aa898fc30bcb712d73e55715a20))
* remove beta status and feature flag for custom device mode destination ([#2409](https://github.com/rudderlabs/rudder-config-schema/issues/2409)) ([8f19849](https://github.com/rudderlabs/rudder-config-schema/commit/8f1984982a38f680d7fdc3fd4c4a6a534d160727))
* replace deprecated status with legacy for Android and iOS SDK sources ([#2396](https://github.com/rudderlabs/rudder-config-schema/issues/2396)) ([7371538](https://github.com/rudderlabs/rudder-config-schema/commit/7371538d42f045a7d39cf77535d0686c0d448349))


### Bug Fixes

* **fb_custom_audience:** remove unused maxUserCount field ([#2415](https://github.com/rudderlabs/rudder-config-schema/issues/2415)) ([e8537b6](https://github.com/rudderlabs/rudder-config-schema/commit/e8537b6d7aeb422b02f77940eaa3ed1f62fe6a0f))
* **google_adwords_remarketing_lists:** customer ID field is optional in webapp ([#2410](https://github.com/rudderlabs/rudder-config-schema/issues/2410)) ([b545441](https://github.com/rudderlabs/rudder-config-schema/commit/b545441903faeda42daf981310c3c9530cd7e659))

### [1.147.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.147.0...v1.147.1) (2026-03-13)


### Bug Fixes

* tiktok schema audienceid ([#2403](https://github.com/rudderlabs/rudder-config-schema/issues/2403)) ([ed68a12](https://github.com/rudderlabs/rudder-config-schema/commit/ed68a121dcd4eb852c524bc44e6c13a4e681b3ee))

## [1.147.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.146.0...v1.147.0) (2026-03-11)


### Features

* replace deprecated status with legacy for Android and iOS sources ([#2400](https://github.com/rudderlabs/rudder-config-schema/issues/2400)) ([e3d082a](https://github.com/rudderlabs/rudder-config-schema/commit/e3d082a990a8e3db4ffda9cfd7094547f98d8b51))

## [1.146.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.145.0...v1.146.0) (2026-03-10)


### Features

* tiktok audience accounts v2 ([#2334](https://github.com/rudderlabs/rudder-config-schema/issues/2334)) ([2f88f37](https://github.com/rudderlabs/rudder-config-schema/commit/2f88f370c6f1ef758067917747b312ce501fd9c5))

## [1.145.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.144.0...v1.145.0) (2026-03-09)


### Features

* cleanup secretKeys in batch-4 destinations (1000+ instances) and add validator rules ([#2373](https://github.com/rudderlabs/rudder-config-schema/issues/2373)) ([d03cd7b](https://github.com/rudderlabs/rudder-config-schema/commit/d03cd7bd5346bdc9bdaf174e45424a6cfe6fb44a))

## [1.144.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.143.0...v1.144.0) (2026-03-09)


### Features

* cleanup secretKeys in batch-3 destinations ([a701704](https://github.com/rudderlabs/rudder-config-schema/commit/a701704711da02eba07224b3e7bf590c042903bc))
* cleanup secretKeys in batch-3 destinations (100-700 instances) ([#2372](https://github.com/rudderlabs/rudder-config-schema/issues/2372)) ([d211db9](https://github.com/rudderlabs/rudder-config-schema/commit/d211db9b278472a8fa8b646e4832f5fde70f38df))

## [1.143.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.142.0...v1.143.0) (2026-03-09)


### Features

* cleanup secretKeys in batch-2 destinations (16-100 instances) ([#2371](https://github.com/rudderlabs/rudder-config-schema/issues/2371)) ([028d770](https://github.com/rudderlabs/rudder-config-schema/commit/028d7702cdb8fdb94260b8bcb333428e8bd50ea9))

## [1.142.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.141.0...v1.142.0) (2026-03-09)


### Features

* cleanup secretKeys in batch-1 destinations (≤15 instances) ([#2370](https://github.com/rudderlabs/rudder-config-schema/issues/2370)) ([c79a0e6](https://github.com/rudderlabs/rudder-config-schema/commit/c79a0e66848d48350a4934ebb0e00d10c29cfb61))

## [1.141.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.140.0...v1.141.0) (2026-03-09)


### Features

* add adjustmentType for GAEC ([#2380](https://github.com/rudderlabs/rudder-config-schema/issues/2380)) ([0814165](https://github.com/rudderlabs/rudder-config-schema/commit/0814165ab94e2b45d3dee24680bad279172790e6))

## [1.140.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.139.1...v1.140.0) (2026-03-05)


### Features

* cleanup includeKeys in destination definitions ([#2369](https://github.com/rudderlabs/rudder-config-schema/issues/2369)) ([3ee5838](https://github.com/rudderlabs/rudder-config-schema/commit/3ee583879634cd8f796b218f5bbd65b6bfd63ef0))

### [1.139.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.139.0...v1.139.1) (2026-02-25)


### Bug Fixes

* enable audience support for Mailchimp destination ([#2359](https://github.com/rudderlabs/rudder-config-schema/issues/2359)) ([472aa3b](https://github.com/rudderlabs/rudder-config-schema/commit/472aa3b983f2622fa9814eb595a2c0a8bbd0113b))

## [1.139.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.138.3...v1.139.0) (2026-02-19)


### Features

* add support of region on CustomerIo Audience ([#2346](https://github.com/rudderlabs/rudder-config-schema/issues/2346)) ([1c40f09](https://github.com/rudderlabs/rudder-config-schema/commit/1c40f09b0a2150ccab14d16a2e098b17bd01e309))

### [1.138.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.138.2...v1.138.3) (2026-02-17)

### [1.138.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.138.1...v1.138.2) (2026-02-17)


### Bug Fixes

* allow underscoreDivideNumbers and allowUsersContextTraits ([#2339](https://github.com/rudderlabs/rudder-config-schema/issues/2339)) ([7327a1c](https://github.com/rudderlabs/rudder-config-schema/commit/7327a1cf1cc4a2b09ee42a85d2c951a251c3058b))
* update regex to support empty spaces in query params ([#2347](https://github.com/rudderlabs/rudder-config-schema/issues/2347)) ([911e9e4](https://github.com/rudderlabs/rudder-config-schema/commit/911e9e4c87dccb7799a977b21ac8935aedce2597))

### [1.138.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.138.0...v1.138.1) (2026-01-28)

## [1.138.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.137.1...v1.138.0) (2026-01-20)


### Features

* add deprecation and new flags to source configurations ([#2305](https://github.com/rudderlabs/rudder-config-schema/issues/2305)) ([477c59e](https://github.com/rudderlabs/rudder-config-schema/commit/477c59e981392f78baa9ce6f7695696287afe10c))


### Bug Fixes

* additionalProperties error when updating AM destination ([#2314](https://github.com/rudderlabs/rudder-config-schema/issues/2314)) ([0ccfe36](https://github.com/rudderlabs/rudder-config-schema/commit/0ccfe36b6d0a4a4766b739e6c78def161d2253be))

### [1.137.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.137.0...v1.137.1) (2026-01-16)


### Bug Fixes

* additionalProperties error when updating AM destination ([#2314](https://github.com/rudderlabs/rudder-config-schema/issues/2314)) ([1806910](https://github.com/rudderlabs/rudder-config-schema/commit/1806910653ad6090a0d1e361d2c44d93da9c0a83))

## [1.137.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.136.0...v1.137.0) (2026-01-06)


### Features

* **fbla:** add single account constraint to accounts ([#2288](https://github.com/rudderlabs/rudder-config-schema/issues/2288)) ([f396b61](https://github.com/rudderlabs/rudder-config-schema/commit/f396b6124c7ded7a823c59bd91c9850580114c57))


### Bug Fixes

* **braze:** rename API Key labels to App Identifier Key in UI config ([#2301](https://github.com/rudderlabs/rudder-config-schema/issues/2301)) ([a75d4ba](https://github.com/rudderlabs/rudder-config-schema/commit/a75d4ba9228b6c9b5f1d948ee4dedca42ba6def8))

## [1.136.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.135.0...v1.136.0) (2025-12-18)


### Features

* **fbla:** add single account constraint to accounts ([#2288](https://github.com/rudderlabs/rudder-config-schema/issues/2288)) ([ca0b6fb](https://github.com/rudderlabs/rudder-config-schema/commit/ca0b6fbfd71419e68dbd184b94f6302ef81ebdf1))
* **sources:** remove feature flags for Android Kotlin and iOS Swift sources ([2ac682d](https://github.com/rudderlabs/rudder-config-schema/commit/2ac682df95d918d40ba8e7af061c2ee97e74c235)), closes [#2296](https://github.com/rudderlabs/rudder-config-schema/issues/2296)

## [1.135.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.134.0...v1.135.0) (2025-12-16)


### Features

* add 4 destinations for swift source ([c4eae8e](https://github.com/rudderlabs/rudder-config-schema/commit/c4eae8eb800ca54348f043040a67838f19662a53))
* add iosSwift source for useNativeSDK in adjust schema json ([ad84805](https://github.com/rudderlabs/rudder-config-schema/commit/ad8480573db3276f0c30f90362a39916882c3dd5))
* enable router transform for Amplitude ([#2273](https://github.com/rudderlabs/rudder-config-schema/issues/2273)) ([233b936](https://github.com/rudderlabs/rudder-config-schema/commit/233b93607c8d0419dde5f17b6676b2b568d0ca7f))
* **fbla:** add cacheEnabled to options for fbla source ([#2255](https://github.com/rudderlabs/rudder-config-schema/issues/2255)) ([6c2ffc3](https://github.com/rudderlabs/rudder-config-schema/commit/6c2ffc3dbd6d5a7e8c4a0749c78892db5c0ee513))
* **snowpipe_streaming:** remove beta flag ([#2262](https://github.com/rudderlabs/rudder-config-schema/issues/2262)) ([cce2de8](https://github.com/rudderlabs/rudder-config-schema/commit/cce2de8fe8dc01259576fd37b19d8d9b34a64e46))


### Bug Fixes

* allow forward slash for http destination in path parameter ([#2285](https://github.com/rudderlabs/rudder-config-schema/issues/2285)) ([302ceb5](https://github.com/rudderlabs/rudder-config-schema/commit/302ceb513d74c7687ef99a14234d9cab07fd00bd))

## [1.134.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.133.0...v1.134.0) (2025-12-09)


### Features

* add cloud mode support for androidKotlin and iosSwift to all the integrations ([#2283](https://github.com/rudderlabs/rudder-config-schema/issues/2283)) ([9d1556f](https://github.com/rudderlabs/rudder-config-schema/commit/9d1556fc0bfaa7b1b7017622d51df609b3d6ac51))

## [1.133.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.131.0...v1.133.0) (2025-12-08)


### Features

* **braze:** add platform-specific api keys support ([#2261](https://github.com/rudderlabs/rudder-config-schema/issues/2261)) ([13d4792](https://github.com/rudderlabs/rudder-config-schema/commit/13d47925b12078c2939260889dff8bf56fd1fcd8))

## [1.132.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.131.0...v1.132.0) (2025-12-02)


### Features

* add 4 destinations for swift source ([c4eae8e](https://github.com/rudderlabs/rudder-config-schema/commit/c4eae8eb800ca54348f043040a67838f19662a53))
* add iosSwift source for useNativeSDK in adjust schema json ([ad84805](https://github.com/rudderlabs/rudder-config-schema/commit/ad8480573db3276f0c30f90362a39916882c3dd5))
* **fbla:** add cacheEnabled to options for fbla source ([#2255](https://github.com/rudderlabs/rudder-config-schema/issues/2255)) ([6c2ffc3](https://github.com/rudderlabs/rudder-config-schema/commit/6c2ffc3dbd6d5a7e8c4a0749c78892db5c0ee513))
* **snowpipe_streaming:** remove beta flag ([#2262](https://github.com/rudderlabs/rudder-config-schema/issues/2262)) ([cce2de8](https://github.com/rudderlabs/rudder-config-schema/commit/cce2de8fe8dc01259576fd37b19d8d9b34a64e46))

## [1.131.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.130.2...v1.131.0) (2025-11-12)


### Features

* **docs:** introduce rudderstack definition ([#2221](https://github.com/rudderlabs/rudder-config-schema/issues/2221)) ([f7b5c72](https://github.com/rudderlabs/rudder-config-schema/commit/f7b5c721cb4d03f8efcd442af675dec2f96d8dc0))
* **fbla:** add ui-config option ([#2220](https://github.com/rudderlabs/rudder-config-schema/issues/2220)) ([9051acd](https://github.com/rudderlabs/rudder-config-schema/commit/9051acdcef8cab1cc788f91cdbcb24f981d8b0ed))
* **fbla:** introduce processor hydration option ([#2219](https://github.com/rudderlabs/rudder-config-schema/issues/2219)) ([30c9598](https://github.com/rudderlabs/rudder-config-schema/commit/30c95989d481ba33d77e0cc482ad81bb60103dff))
* onboard fbla configs ([#2215](https://github.com/rudderlabs/rudder-config-schema/issues/2215)) ([18e6d96](https://github.com/rudderlabs/rudder-config-schema/commit/18e6d9653438d20765167d44d2519ea0fee61e8c))
* **sources:** update Android and iOS source display names ([#2226](https://github.com/rudderlabs/rudder-config-schema/issues/2226)) ([c9e028f](https://github.com/rudderlabs/rudder-config-schema/commit/c9e028f171b3839442bac1fe46935e1009d934a9))


### Bug Fixes

* **sprig:** add supportedMessageTypes to Sprig's db-config.json ([#2232](https://github.com/rudderlabs/rudder-config-schema/issues/2232)) ([a21221b](https://github.com/rudderlabs/rudder-config-schema/commit/a21221b2a90abdc600f8d8688ed5677693a4b29d))

### [1.130.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.130.1...v1.130.2) (2025-11-11)


### Bug Fixes

* kafka ca cert should be multiline text ([006caf6](https://github.com/rudderlabs/rudder-config-schema/commit/006caf663bfc5168108cea7addc2b2f551c51dea))

### [1.130.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.130.0...v1.130.1) (2025-11-06)


### Bug Fixes

* **braze:** sendPurchaseEventWithExtraProperties field not showing up in UI ([de9d84d](https://github.com/rudderlabs/rudder-config-schema/commit/de9d84d01cc8ca5edd4c9fd59a19169603a701eb))

## [1.130.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.129.2...v1.130.0) (2025-10-30)


### Features

* **destinations:** add iosSwift source type support to multiple destinations ([#2213](https://github.com/rudderlabs/rudder-config-schema/issues/2213)) ([1bdc03b](https://github.com/rudderlabs/rudder-config-schema/commit/1bdc03b4b127cff73b866e644c316ac3c778df5f))
* **destinations:** add kotlinAndroid source type support to multiple destinations ([#2207](https://github.com/rudderlabs/rudder-config-schema/issues/2207)) ([14989ac](https://github.com/rudderlabs/rudder-config-schema/commit/14989ac06c44199d381e36114b695df575276ab5))
* **sources:** add iOS Swift source configuration ([#2212](https://github.com/rudderlabs/rudder-config-schema/issues/2212)) ([84f8409](https://github.com/rudderlabs/rudder-config-schema/commit/84f840945c41f1c9d1d92aa87bf08415c2ffc12f))
* **sources:** add Kotlin Android source type with feature flag support ([#2206](https://github.com/rudderlabs/rudder-config-schema/issues/2206)) ([a32a37b](https://github.com/rudderlabs/rudder-config-schema/commit/a32a37b31af312cc5557abd84cc00955a8f2588a))
* **sources:** add Kotlin server source type with feature flag support ([#2222](https://github.com/rudderlabs/rudder-config-schema/issues/2222)) ([d8d05ab](https://github.com/rudderlabs/rudder-config-schema/commit/d8d05ab0fb9fcd4cf8a27cc39776c1f0045c38d2))

### [1.129.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.129.2...v1.129.3) (2025-10-23)

### [1.129.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.129.0...v1.129.2) (2025-10-07)


### Bug Fixes

* **braze:** allow track anonymous user for web device only ([#2200](https://github.com/rudderlabs/rudder-config-schema/issues/2200)) ([ba38652](https://github.com/rudderlabs/rudder-config-schema/commit/ba386529e031821bf8d15543c5a27d3f3297451e))
* gcp credentials for snowflake destination is not secret ([#2194](https://github.com/rudderlabs/rudder-config-schema/issues/2194)) ([28f4831](https://github.com/rudderlabs/rudder-config-schema/commit/28f483177d1471dc58b6f69a469941f4b1f0da80))

### [1.129.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.129.0...v1.129.1) (2025-10-01)


### Bug Fixes

* gcp credentials for snowflake destination is not secret ([#2194](https://github.com/rudderlabs/rudder-config-schema/issues/2194)) ([d98f3dc](https://github.com/rudderlabs/rudder-config-schema/commit/d98f3dc693ea56cbc88662894b0db56c479407cc))

## [1.129.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.128.0...v1.129.0) (2025-09-29)


### Features

* onboard dub ([#2184](https://github.com/rudderlabs/rudder-config-schema/issues/2184)) ([9e29cce](https://github.com/rudderlabs/rudder-config-schema/commit/9e29cce847a795bd6214a18a2a5781230c897ca7))

## [1.128.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.127.0...v1.128.0) (2025-09-24)


### Features

* add flutter support for install attribution tracking in schema and db config ([95a64d2](https://github.com/rudderlabs/rudder-config-schema/commit/95a64d291a07fc9cc68d80ae03f5a16be0c23617))
* add install attribution toggle for adjust ([35a7965](https://github.com/rudderlabs/rudder-config-schema/commit/35a7965037ceb2e75ed72f41d75aa01aba9c2c78))
* enforce appToken requirement and update JSON schema for install attribution ([893b66d](https://github.com/rudderlabs/rudder-config-schema/commit/893b66d4037943b55feebba8595037e9c5fdb3c2))
* remove flutter support from schema and db config of adjust ([bb272de](https://github.com/rudderlabs/rudder-config-schema/commit/bb272defe359b6c7d70086d2e5d804986915fbcb))
* reposition install attribution toggle in UI configuration ([84bf931](https://github.com/rudderlabs/rudder-config-schema/commit/84bf9318108d3c399c21565b382d97f7b7dbcf36))

## [1.127.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.126.0...v1.127.0) (2025-09-13)


### Features

* **sftp:** add sortColumnNames boolean field for CSV format ([85aec3a](https://github.com/rudderlabs/rudder-config-schema/commit/85aec3aa7639f3570b53736af0998ea06b6f2bca))

## [1.126.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.125.0...v1.126.0) (2025-09-11)


### Features

* **postscript:** enable WH source ([#2160](https://github.com/rudderlabs/rudder-config-schema/issues/2160)) ([1a6e76a](https://github.com/rudderlabs/rudder-config-schema/commit/1a6e76a2a0799b0fa4972cb34b7f76ff2b11297f))

## [1.125.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.124.0...v1.125.0) (2025-09-02)


### Features

* add manualSync field for snowflake in backend ([#2146](https://github.com/rudderlabs/rudder-config-schema/issues/2146)) ([5e78b98](https://github.com/rudderlabs/rudder-config-schema/commit/5e78b987e1e805ab55b1b938bd26b5033bdcea19))
* add track event support for ms clarity ([#2153](https://github.com/rudderlabs/rudder-config-schema/issues/2153)) ([7e51bd5](https://github.com/rudderlabs/rudder-config-schema/commit/7e51bd54b7658caf7eb5608b583c576ff716db68))


### Bug Fixes

* linting of account validation test ([#2149](https://github.com/rudderlabs/rudder-config-schema/issues/2149)) ([6d8bf95](https://github.com/rudderlabs/rudder-config-schema/commit/6d8bf955ad1e6ba580e0b70a21925b5a28e98c50))
* linting of py and json files ([#2145](https://github.com/rudderlabs/rudder-config-schema/issues/2145)) ([127f1ca](https://github.com/rudderlabs/rudder-config-schema/commit/127f1ca3a007dde5ae63cecb37769ae2fb42164f))

## [1.124.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.123.0...v1.124.0) (2025-08-19)


### Features

* onboard account definitions for google destinations ([#2127](https://github.com/rudderlabs/rudder-config-schema/issues/2127)) ([26764b1](https://github.com/rudderlabs/rudder-config-schema/commit/26764b1e275e699a0802fb193226eeb07887f30a))

## [1.123.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.122.0...v1.123.0) (2025-07-30)


### Features

* **monenage:** add id resolution toggle ([#2119](https://github.com/rudderlabs/rudder-config-schema/issues/2119)) ([cf64901](https://github.com/rudderlabs/rudder-config-schema/commit/cf64901654769ad8bb447f04d2e40146a234c2b6))


### Bug Fixes

* s3 datalake destination allowing empty access keys if roleBasedAuth is false ([#2113](https://github.com/rudderlabs/rudder-config-schema/issues/2113)) ([917b599](https://github.com/rudderlabs/rudder-config-schema/commit/917b599769f37d41ed6fd34cb9b834a1c9d11754))

## [1.122.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.121.0...v1.122.0) (2025-07-28)


### Features

* add manual deploy workflow with verbose option ([240565e](https://github.com/rudderlabs/rudder-config-schema/commit/240565e4492d8c94fc00e3c1ed1016f7cc96141c))
* add production deployment validation to manual-deploy workflow ([99c5370](https://github.com/rudderlabs/rudder-config-schema/commit/99c537051b7a80a5ab961fcecc21edd7e15be549))
* **comscore:** add js device mode config  ([#2104](https://github.com/rudderlabs/rudder-config-schema/issues/2104)) ([d59beb0](https://github.com/rudderlabs/rudder-config-schema/commit/d59beb0309c431256b6443340df594959cc5eec9))
* onboarding new custom device mode destination ([#2118](https://github.com/rudderlabs/rudder-config-schema/issues/2118)) ([f11a454](https://github.com/rudderlabs/rudder-config-schema/commit/f11a454b323f91b5bd23ee637347d64a4747e1c9))


### Bug Fixes

* improve Slack destination UI config clarity and placeholders ([#2101](https://github.com/rudderlabs/rudder-config-schema/issues/2101)) ([68ab668](https://github.com/rudderlabs/rudder-config-schema/commit/68ab66896df980d0b0a6db2317f6e1e800c03af9))

## [1.121.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.120.0...v1.121.0) (2025-07-21)


### Features

* add new toggle button enableNewIdentifyFlow for attentive ([#2102](https://github.com/rudderlabs/rudder-config-schema/issues/2102)) ([a8e4679](https://github.com/rudderlabs/rudder-config-schema/commit/a8e46798158728807221a7be8930ca7110f2b328))

## 1.120.0 (2025-07-21)


### Bug Fixes
* update fb markeing image to v8.3.19 ([#2108](https://github.com/rudderlabs/rudder-config-schema/issues/2108)) ([474a5e5](https://github.com/rudderlabs/rudder-config-schema/commit/474a5e5669580bd19610a7a8240f9e7f624f67c0))



## [1.119.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.118.1...v1.119.0) (2025-07-14)


### Features

* add dry run capabilities to deployAccountsToDB.py and enhance documentation ([9e16d37](https://github.com/rudderlabs/rudder-config-schema/commit/9e16d372344045977385a3e7052884e557493a2c))
* **salesforce_oauth:** add account definitions ([#2079](https://github.com/rudderlabs/rudder-config-schema/issues/2079)) ([7256c0b](https://github.com/rudderlabs/rudder-config-schema/commit/7256c0b02a3dd690573d0814653e3b13e7d9cf58))
* **salesforce_oauth:** move to the new form builder ([#2080](https://github.com/rudderlabs/rudder-config-schema/issues/2080)) ([6a5b752](https://github.com/rudderlabs/rudder-config-schema/commit/6a5b7529680af12417605f738784c4292b39383f))


### Bug Fixes

* code rabbit comments ([d17b749](https://github.com/rudderlabs/rudder-config-schema/commit/d17b7490f242a2e873cc8abbb3733a53fa147aa9))
* correct API endpoint from 'accounts' to 'account' in deployAccountsToDB.py ([e46b603](https://github.com/rudderlabs/rudder-config-schema/commit/e46b603d0e55c49a683a37457137a71d9e403394))
* resolve pr comments and conflicts ([4b79be8](https://github.com/rudderlabs/rudder-config-schema/commit/4b79be8bf886e9736ae862941feaeaf1efe54f81))

### [1.118.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.118.0...v1.118.1) (2025-07-11)


### Bug Fixes

* update fb marketing connector image to v8.3.18 ([#2092](https://github.com/rudderlabs/rudder-config-schema/issues/2092)) ([8e93b31](https://github.com/rudderlabs/rudder-config-schema/commit/8e93b31320b2bb968384b38227f6609ec106cc8d))

## [1.118.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.117.0...v1.118.0) (2025-07-07)


### Features

* add new mapping for tiktok ads ([#2078](https://github.com/rudderlabs/rudder-config-schema/issues/2078)) ([095b916](https://github.com/rudderlabs/rudder-config-schema/commit/095b916a9b8e9315cf0dfa22beffb78e3c919654))
* onboard postscript destination ([#2073](https://github.com/rudderlabs/rudder-config-schema/issues/2073)) ([5d0adb8](https://github.com/rudderlabs/rudder-config-schema/commit/5d0adb8db4370d228f16b55bcfb2ea84b1d502a3))
* support for iceberg tables in snowpipe streaming destination ([#2051](https://github.com/rudderlabs/rudder-config-schema/issues/2051)) ([b77df27](https://github.com/rudderlabs/rudder-config-schema/commit/b77df27b2b304c6ba446bf4e1ddc0002eab9d4a8))


### Bug Fixes

* remove unused client side filtering in fb conversions ([#2076](https://github.com/rudderlabs/rudder-config-schema/issues/2076)) ([f2b8ec5](https://github.com/rudderlabs/rudder-config-schema/commit/f2b8ec5009ad64294396a358fc870f5313ef5dc3))

## [1.117.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.116.1...v1.117.0) (2025-06-23)


### Features

* **zoho:** remove region from the zoho configs ([#2067](https://github.com/rudderlabs/rudder-config-schema/issues/2067)) ([79349f6](https://github.com/rudderlabs/rudder-config-schema/commit/79349f6ae1f238cde013980d319cba51abd2a5ac))


### Bug Fixes

* criteo audience incorrect schema ([#2044](https://github.com/rudderlabs/rudder-config-schema/issues/2044)) ([b5111e8](https://github.com/rudderlabs/rudder-config-schema/commit/b5111e823f5d573f127180e734b4510d57d8371b))
* increase length limit for host in postgres destination ([#2062](https://github.com/rudderlabs/rudder-config-schema/issues/2062)) ([6acba41](https://github.com/rudderlabs/rudder-config-schema/commit/6acba415d6b2e6b28643d38cdb7f9d21c1751c6f))
* team slum while checking membership ([9146d3a](https://github.com/rudderlabs/rudder-config-schema/commit/9146d3a2864050192ab89cfcb79a25e01ae5a7a2))

### [1.116.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.116.1...v1.116.2) (2025-06-18)


### Bug Fixes

* increase length limit for host in postgres destination ([32910ea](https://github.com/rudderlabs/rudder-config-schema/commit/32910ea072028c55e22183d6a0c6a5ceb6ba2c26))
* increase length limit for host in postgres destination ([#2062](https://github.com/rudderlabs/rudder-config-schema/issues/2062)) ([6acba41](https://github.com/rudderlabs/rudder-config-schema/commit/6acba415d6b2e6b28643d38cdb7f9d21c1751c6f))

### [1.116.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.116.0...v1.116.1) (2025-06-17)


### Bug Fixes

* criteo audience incorrect schema ([#2044](https://github.com/rudderlabs/rudder-config-schema/issues/2044)) ([#2058](https://github.com/rudderlabs/rudder-config-schema/issues/2058)) ([ccd9651](https://github.com/rudderlabs/rudder-config-schema/commit/ccd965117ab2f912799e061d7f5979c60238b153))
* update Attentive Tag signUpSourceId pattern to optional ([6cbe039](https://github.com/rudderlabs/rudder-config-schema/commit/6cbe03929afca85a8485e48464403ec3d9c9d82b))

## [1.116.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.115.0...v1.116.0) (2025-06-12)


### Features

* enable update of accountDefinition on production ([#2053](https://github.com/rudderlabs/rudder-config-schema/issues/2053)) ([0f4ed31](https://github.com/rudderlabs/rudder-config-schema/commit/0f4ed31561b0ed19f40513cf2fe0b2f76b5482a8))

## [1.115.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.114.4...v1.115.0) (2025-06-11)


### Features

* **account-management:** add account management field to all oauth destinations ui-config ([#2046](https://github.com/rudderlabs/rudder-config-schema/issues/2046)) ([805193a](https://github.com/rudderlabs/rudder-config-schema/commit/805193a7ca97daec279e70e6dcdf4c0e353f36a9))
* add backend validations for immutable fields in bq destination ([#2042](https://github.com/rudderlabs/rudder-config-schema/issues/2042)) ([a03cdba](https://github.com/rudderlabs/rudder-config-schema/commit/a03cdba1d48881c8dbda70d0d361f50241a5bb07))
* add disable live events options config ([#2034](https://github.com/rudderlabs/rudder-config-schema/issues/2034)) ([10dbb9b](https://github.com/rudderlabs/rudder-config-schema/commit/10dbb9b61396b3ce500d2eb35fef2ecbfe2d0ce1))
* add new account management field for zoho ([#2048](https://github.com/rudderlabs/rudder-config-schema/issues/2048)) ([7f960b3](https://github.com/rudderlabs/rudder-config-schema/commit/7f960b33c2a9bebf015454f07292dfff27f67f2b))
* add oauth-account to zoho_dev ([#2036](https://github.com/rudderlabs/rudder-config-schema/issues/2036)) ([6378da5](https://github.com/rudderlabs/rudder-config-schema/commit/6378da5a885cc65bc67eb68c8973e8ce8114d611))
* add support of accounts to zoho ([#2045](https://github.com/rudderlabs/rudder-config-schema/issues/2045)) ([90899f9](https://github.com/rudderlabs/rudder-config-schema/commit/90899f902c78cbd943dd69a428707adcba86f999))
* update zoho_dev destination with new config and schema ([#2013](https://github.com/rudderlabs/rudder-config-schema/issues/2013)) ([44e55eb](https://github.com/rudderlabs/rudder-config-schema/commit/44e55eb4a6af174741f7cbdb40989e12d96cce5b))
* **zoho:** hide region field when the account management feature flag is enabled ([#2049](https://github.com/rudderlabs/rudder-config-schema/issues/2049)) ([4c85985](https://github.com/rudderlabs/rudder-config-schema/commit/4c85985430d3be0843194a6541417127e4036c3f))


### Bug Fixes

* remove unused warehouse field from snowpipe streaming destination ([#2035](https://github.com/rudderlabs/rudder-config-schema/issues/2035)) ([2e72838](https://github.com/rudderlabs/rudder-config-schema/commit/2e728381a26a7e26245db12c85f08d243e3f6b5d))

### [1.114.4](https://github.com/rudderlabs/rudder-config-schema/compare/v1.114.3...v1.114.4) (2025-06-02)

### [1.114.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.114.2...v1.114.3) (2025-05-12)

### [1.114.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.114.1...v1.114.2) (2025-05-09)

### [1.114.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.114.0...v1.114.1) (2025-05-05)

## [1.114.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.113.3...v1.114.0) (2025-05-05)


### Features

* add support for account-definitions in ci/cd ([#1986](https://github.com/rudderlabs/rudder-config-schema/issues/1986)) ([fbe4bbf](https://github.com/rudderlabs/rudder-config-schema/commit/fbe4bbfcce8da6add58635954824060e0330dbf2))
* add support for accountInput form builder v2 component in zoho_dev ([#1997](https://github.com/rudderlabs/rudder-config-schema/issues/1997)) ([5a23da9](https://github.com/rudderlabs/rudder-config-schema/commit/5a23da973308a8318401a3519df737de62a369c2))
* **bot-blocking:** add bot-blocking support to js, amp, shopify, flutter ([#2000](https://github.com/rudderlabs/rudder-config-schema/issues/2000)) ([ef7b576](https://github.com/rudderlabs/rudder-config-schema/commit/ef7b576fb7f01c9efcd7d4cac76a65e68ad72852))
* loops destination config ([#1860](https://github.com/rudderlabs/rudder-config-schema/issues/1860)) ([#1923](https://github.com/rudderlabs/rudder-config-schema/issues/1923)) ([54045fa](https://github.com/rudderlabs/rudder-config-schema/commit/54045fad9dff31c38d648e78fa33a869ab5b1f4d))
* snapchat v3 ([#1883](https://github.com/rudderlabs/rudder-config-schema/issues/1883)) ([7024782](https://github.com/rudderlabs/rudder-config-schema/commit/70247822b530d9de103f6321082140b115f9687e))

### [1.113.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.113.2...v1.113.3) (2025-05-03)


### Bug Fixes

* test ([28fca4c](https://github.com/rudderlabs/rudder-config-schema/commit/28fca4ce4f7fdd65967df76a169f0e0ee7417832))

### [1.113.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.113.1...v1.113.2) (2025-04-15)

### [1.113.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.113.0...v1.113.1) (2025-04-14)


### Bug Fixes

* js sdk endpoint regex update and make it optional and add cdk flag ([98968c8](https://github.com/rudderlabs/rudder-config-schema/commit/98968c896ce75cf74a1e4b6ec0cc0198f2644ced))

## [1.113.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.112.1...v1.113.0) (2025-04-08)


### Features

* added union and append operation in mp ([#1973](https://github.com/rudderlabs/rudder-config-schema/issues/1973)) ([ef97a28](https://github.com/rudderlabs/rudder-config-schema/commit/ef97a28bf1966961a3652a27b4cb9fefb550c008))
* onboard userpilot destination configuration ([0f506f1](https://github.com/rudderlabs/rudder-config-schema/commit/0f506f1baf7ce1074f7ede5b01b790a7d5a9ddc4))


### [1.112.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.112.0...v1.112.1) (2025-04-04)


### Bug Fixes

* bigquery disable view creation option ([#1976](https://github.com/rudderlabs/rudder-config-schema/issues/1976)) ([35a1b80](https://github.com/rudderlabs/rudder-config-schema/commit/35a1b809ddfa1e8ef5322562c0bd7950cd430798))

## [1.112.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.111.0...v1.112.0) (2025-04-01)


### Features

* added tik tok ads standard events ([#1965](https://github.com/rudderlabs/rudder-config-schema/issues/1965)) ([2ff6ea8](https://github.com/rudderlabs/rudder-config-schema/commit/2ff6ea854045e87c5d0762348d1d01a6c8b220e4))

## [1.111.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.110.0...v1.111.0) (2025-03-26)


### Features

* oauth support in databricks source ([#1911](https://github.com/rudderlabs/rudder-config-schema/issues/1911)) ([ed8a588](https://github.com/rudderlabs/rudder-config-schema/commit/ed8a588d8e63d4d200f7cd4eaa9525e37fe7045b))

## [1.110.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.109.1...v1.110.0) (2025-03-24)


### Features

* added india residency support in mixpanel destination ([#1950](https://github.com/rudderlabs/rudder-config-schema/issues/1950)) ([8ecb2b0](https://github.com/rudderlabs/rudder-config-schema/commit/8ecb2b0afbd5399ac43b48f3b40f169133faa835))

### [1.109.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.109.0...v1.109.1) (2025-03-24)

## [1.109.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.108.0...v1.109.0) (2025-03-18)


### Features

* add iubenda to all remaining destinations ([#1916](https://github.com/rudderlabs/rudder-config-schema/issues/1916)) ([d0d0296](https://github.com/rudderlabs/rudder-config-schema/commit/d0d029615fd36773944ca74c135c00c8dc2952c7))
* onboarding new destination accoil analytics ([#1928](https://github.com/rudderlabs/rudder-config-schema/issues/1928)) ([fa40695](https://github.com/rudderlabs/rudder-config-schema/commit/fa40695342157df02a69735bbc8e1f8b08d0504f))


### Bug Fixes

* missing token error in databricks oauth config ([#1925](https://github.com/rudderlabs/rudder-config-schema/issues/1925)) ([471e4de](https://github.com/rudderlabs/rudder-config-schema/commit/471e4dee142c6dc132687311696a34e08332051c))
* remove workflows using tj-actions changed-files action ([44e712c](https://github.com/rudderlabs/rudder-config-schema/commit/44e712c0cbfe04a2573bd9fa6033e1ad095b52bf))

## [1.108.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.107.0...v1.108.0) (2025-03-13)


### Features

* disable json mapper in klaviyo bulk upload destination ([#1933](https://github.com/rudderlabs/rudder-config-schema/issues/1933)) ([6e1f997](https://github.com/rudderlabs/rudder-config-schema/commit/6e1f9974f9bcfd0b99fa0b0e9101f8d0a9eb57d9))

## [1.107.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.106.1...v1.107.0) (2025-03-10)


### Features

* add object data support moengage ([#1909](https://github.com/rudderlabs/rudder-config-schema/issues/1909)) ([4049e30](https://github.com/rudderlabs/rudder-config-schema/commit/4049e30df6b9963eaf88b52be6e2cddf5024694e))
* oauth support in databricks destination ([#1912](https://github.com/rudderlabs/rudder-config-schema/issues/1912)) ([98f74e4](https://github.com/rudderlabs/rudder-config-schema/commit/98f74e4af8a31686acebdc2f3482623051587cc5))
* onboarding new source facebook lead ads ([#1910](https://github.com/rudderlabs/rudder-config-schema/issues/1910)) ([2d82dd1](https://github.com/rudderlabs/rudder-config-schema/commit/2d82dd1cd380c8f4b879173e496cd519dfed3c41))

### [1.106.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.106.0...v1.106.1) (2025-03-03)

### Features

* adds iubenda to subset of destinations ([#1915](https://github.com/rudderlabs/rudder-config-schema/issues/1915)) ([0f6bc16](https://github.com/rudderlabs/rudder-config-schema/commit/0f6bc1673b024ea1500496625ba3c79638d14e3f))

## [1.106.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.105.0...v1.106.0) (2025-02-21)


### Features

* **gtm:** added support for environment configs ([#1906](https://github.com/rudderlabs/rudder-config-schema/issues/1906)) ([302d2c7](https://github.com/rudderlabs/rudder-config-schema/commit/302d2c7d56bc2abe19d2547dbb7e8c142471543e))
* **http:** update labels and regex for a couple of field ([#1903](https://github.com/rudderlabs/rudder-config-schema/issues/1903)) ([2b51393](https://github.com/rudderlabs/rudder-config-schema/commit/2b513939f0c31829733b2ab966a959ef60f024b1))


### Bug Fixes

* incorrect preRequisiteField of "cleanupObjectStorageFiles" in s3 datalake ([#1905](https://github.com/rudderlabs/rudder-config-schema/issues/1905)) ([ca53abb](https://github.com/rudderlabs/rudder-config-schema/commit/ca53abb9328ce1162dc55d4086cb7aa7bede2afa))

## [1.105.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.104.0...v1.105.0) (2025-02-17)


### Features

* added drop traits in track call feature for mixpanel ([#1882](https://github.com/rudderlabs/rudder-config-schema/issues/1882)) ([c6d8b7b](https://github.com/rudderlabs/rudder-config-schema/commit/c6d8b7b653d45ac672413612cbb708a03b9b5519))
* allow configuring of object storage files deletion for warehouse destinations ([#1896](https://github.com/rudderlabs/rudder-config-schema/issues/1896)) ([2547b0c](https://github.com/rudderlabs/rudder-config-schema/commit/2547b0cfd63787f45afec75e06af5e1450950214))
* **http:** updated labels and addressed product feedback ([#1898](https://github.com/rudderlabs/rudder-config-schema/issues/1898)) ([0f29945](https://github.com/rudderlabs/rudder-config-schema/commit/0f29945ca72c0025b64b7bb9378dd45dcae8be73))
* **http:** updated regex and some labels ([#1895](https://github.com/rudderlabs/rudder-config-schema/issues/1895)) ([f5cd4cf](https://github.com/rudderlabs/rudder-config-schema/commit/f5cd4cf6b3b49788c3ee6f1e2ec2a7a4b1105437))

## [1.104.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.103.0...v1.104.0) (2025-02-04)


### Features

* **http:** add new field xmlRootKey and updated regex for some fields ([#1884](https://github.com/rudderlabs/rudder-config-schema/issues/1884)) ([a9c3a6d](https://github.com/rudderlabs/rudder-config-schema/commit/a9c3a6d1faf05af21766f8296ffda3930575d479))
* **http:** add support for form format ([#1876](https://github.com/rudderlabs/rudder-config-schema/issues/1876)) ([10ebbd9](https://github.com/rudderlabs/rudder-config-schema/commit/10ebbd9e66c07f88c6798182e1f91242d11a2408))
* onboarding customerio segment  ([#1853](https://github.com/rudderlabs/rudder-config-schema/issues/1853)) ([fe53d8c](https://github.com/rudderlabs/rudder-config-schema/commit/fe53d8c103b4d4e8899e7fd614511f843743487b))


### Bug Fixes

* clean up adobe analytics dynamic config support ([#1857](https://github.com/rudderlabs/rudder-config-schema/issues/1857)) ([fed05fa](https://github.com/rudderlabs/rudder-config-schema/commit/fed05faaf99472c31c413b17502ca498ae9b6acf))

## [1.103.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.102.0...v1.103.0) (2025-02-04)


### Features

* **new-form-builder:** updated the regex for initial fields to not allow empty string ([#1888](https://github.com/rudderlabs/rudder-config-schema/issues/1888)) ([00e105f](https://github.com/rudderlabs/rudder-config-schema/commit/00e105f384fd2a3795661eaf38af43746defe340))

## [1.102.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.101.1...v1.102.0) (2025-01-20)


### Features

* **http:** add urlPreview custom field to ui-config ([#1869](https://github.com/rudderlabs/rudder-config-schema/issues/1869)) ([41be203](https://github.com/rudderlabs/rudder-config-schema/commit/41be20376268251ebe06c6dd909f0e8752006647))

### [1.101.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.101.0...v1.101.1) (2025-01-14)

## [1.101.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.100.0...v1.101.0) (2025-01-14)

### Bug Fixes

* update config for klaviyo and ga4 v2 ([09d4977](https://github.com/rudderlabs/rudder-config-schema/pull/1863/commits/7efcfd1c017a5608710babb40a28d3c145cd8c85))

## [1.100.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.99.1...v1.100.0) (2024-12-18)


### Features

* add tags for sdk source types ([#1841](https://github.com/rudderlabs/rudder-config-schema/issues/1841)) ([1f4e1c5](https://github.com/rudderlabs/rudder-config-schema/commit/1f4e1c5edb6fb95be21e62d5671427a91a371a50))


### Bug Fixes

* enable ga4 v2 as beta ([4ba0df7](https://github.com/rudderlabs/rudder-config-schema/pull/1863/commits/4ba0df7dc0694e6469b6aa9fa6db427b54b5dc90))
* pr body in constants pr workflow ([83d7b26](https://github.com/rudderlabs/rudder-config-schema/commit/83d7b2674f2b4bc209331d1dcd2b3c3bacafb4ab))
* pr body in constants pr workflow ([3d227f7](https://github.com/rudderlabs/rudder-config-schema/commit/3d227f7126c96df9bf64fbd9587ac5d8f19fe17c))
* pr labels in constants pr workflow ([e8c5167](https://github.com/rudderlabs/rudder-config-schema/commit/e8c5167cad5f9792e2621ddc7695fe85b7aa8fb4))
* onboard topsort destination ([#1842](https://github.com/rudderlabs/rudder-config-schema/issues/1842)) ([#1846](https://github.com/rudderlabs/rudder-config-schema/issues/1846)) ([0ce45b6](https://github.com/rudderlabs/rudder-config-schema/commit/0ce45b6bc44a29226353b2ad8d929f7372eac235))

### [1.99.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.99.0...v1.99.1) (2024-12-12)

### Bug Fixes

* **http:** update the default for propertiesMapping ([#1838](https://github.com/rudderlabs/rudder-config-schema/issues/1838)) ([5fc592f](https://github.com/rudderlabs/rudder-config-schema/commit/5fc592f4d52697737f6716a93e5b6372d3211e98))

## [1.99.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.98.2...v1.99.0) (2024-12-10)


### Features

* add iubenda to a subset of destinations ([#1795](https://github.com/rudderlabs/rudder-config-schema/issues/1795)) ([65b6f16](https://github.com/rudderlabs/rudder-config-schema/commit/65b6f16bc5de853c0dca0b6fe031f3e323b3ba73))
* add iubenda to shopify source in tiktok ads dest ([#1824](https://github.com/rudderlabs/rudder-config-schema/issues/1824)) ([0d681b1](https://github.com/rudderlabs/rudder-config-schema/commit/0d681b10bd46b1bdb84d42b48b06f1d01daad785))
* generate destination constants ([#1800](https://github.com/rudderlabs/rudder-config-schema/issues/1800)) ([5f58915](https://github.com/rudderlabs/rudder-config-schema/commit/5f589157b7c947ae7fd4ae46fe908588f8c67abf))
* update mapping component regex for HTTP destination ([#1820](https://github.com/rudderlabs/rudder-config-schema/issues/1820)) ([54c5b17](https://github.com/rudderlabs/rudder-config-schema/commit/54c5b17e87eccbf77dc911ed1449f272917f3084))


### Bug Fixes

* constants pr workflow to keep all steps under the same job ([#1834](https://github.com/rudderlabs/rudder-config-schema/issues/1834)) ([e57aa07](https://github.com/rudderlabs/rudder-config-schema/commit/e57aa07e578f4017d06465baf82bca580233f8aa))
* **http:** updated property mapping regex ([#1830](https://github.com/rudderlabs/rudder-config-schema/issues/1830)) ([186f04a](https://github.com/rudderlabs/rudder-config-schema/commit/186f04a63533a4240998e7eb26afd3a8b610e629))
* pr body in constants pr workflow ([133681a](https://github.com/rudderlabs/rudder-config-schema/commit/133681ab820690d07c3c3364d573557215ea5fe9))
* tokens in constants pr workflow ([05eaf6e](https://github.com/rudderlabs/rudder-config-schema/commit/05eaf6e594d2106844797a3ff88787f7752afcc0))
* tokens in constants pr workflow ([676e0b0](https://github.com/rudderlabs/rudder-config-schema/commit/676e0b0ffb9adf5a7a13544be7d1a601f602ec50))

### [1.98.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.98.1...v1.98.2) (2024-12-04)


### Bug Fixes

* clean up legacy consent management UI fields ([#1826](https://github.com/rudderlabs/rudder-config-schema/issues/1826)) ([f9ced4e](https://github.com/rudderlabs/rudder-config-schema/commit/f9ced4ec96b9ec26e41083d9632ef5225d2b8a30))

### [1.98.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.98.0...v1.98.1) (2024-11-21)

## [1.98.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.97.3...v1.98.0) (2024-11-18)


### Features

* gaec migration ([#1783](https://github.com/rudderlabs/rudder-config-schema/issues/1783)) ([6e42f7f](https://github.com/rudderlabs/rudder-config-schema/commit/6e42f7f3b333642d5302f0ababac482fa852d3b5))
* iterable eudc ([#1762](https://github.com/rudderlabs/rudder-config-schema/issues/1762)) ([fb89118](https://github.com/rudderlabs/rudder-config-schema/commit/fb89118b5b883787705b1c12f5e93ca13fd5acfe))
* muliselect int-info component ([#1792](https://github.com/rudderlabs/rudder-config-schema/issues/1792)) ([2e64eca](https://github.com/rudderlabs/rudder-config-schema/commit/2e64ecac8d7fe981f327e8253cd13821d7927c3c))
* onboard linkedin audience destination ([#1758](https://github.com/rudderlabs/rudder-config-schema/issues/1758)) ([a039627](https://github.com/rudderlabs/rudder-config-schema/commit/a039627f5ed48cfb40f18198df3e742a219f705b))
* onboarding intercom v2 retl support ([#1781](https://github.com/rudderlabs/rudder-config-schema/issues/1781)) ([076d6a9](https://github.com/rudderlabs/rudder-config-schema/commit/076d6a901fb4372a66183a0b5c9f2fdf65b24b8d))


### Bug Fixes

* gaec schema ([#1787](https://github.com/rudderlabs/rudder-config-schema/issues/1787)) ([faa4fa6](https://github.com/rudderlabs/rudder-config-schema/commit/faa4fa61a60edae5a9aaf3242b9d61da8654c2f9))
* http enchancements ([#1759](https://github.com/rudderlabs/rudder-config-schema/issues/1759)) ([3886598](https://github.com/rudderlabs/rudder-config-schema/commit/38865980a34deb77fb33e9b6f8948fa37aeee10b))
* revert develop changes gaec ([#1802](https://github.com/rudderlabs/rudder-config-schema/issues/1802)) ([c70c6b0](https://github.com/rudderlabs/rudder-config-schema/commit/c70c6b0c0942ac4999ac5511a5659014d1fc85ee))

### [1.97.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.97.2...v1.97.3) (2024-11-14)


### Bug Fixes

* bq partitioning for additional columns ([#1797](https://github.com/rudderlabs/rudder-config-schema/issues/1797)) ([498f0b0](https://github.com/rudderlabs/rudder-config-schema/commit/498f0b0afa11ef8e18902950de00f01651e440c4))

### [1.97.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.97.1...v1.97.2) (2024-11-07)


### Bug Fixes

* webhook url regex to support ports with valid dns ([#1788](https://github.com/rudderlabs/rudder-config-schema/issues/1788)) ([3d91ced](https://github.com/rudderlabs/rudder-config-schema/commit/3d91ced7213453e1c7c8128c0367ac13cf3cc868))

### [1.97.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.97.0...v1.97.1) (2024-11-01)


### Bug Fixes

* **MP:** now showing setOnceProperties in cloud mode also ([#1779](https://github.com/rudderlabs/rudder-config-schema/issues/1779)) ([760e5cb](https://github.com/rudderlabs/rudder-config-schema/commit/760e5cbcc43c4661a5f0c9bd3ae0762f8b3fb43e))

## [1.97.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.96.0...v1.97.0) (2024-10-25)


### Features

* gainsight px device mode support ([#1741](https://github.com/rudderlabs/rudder-config-schema/issues/1741)) ([fae32ff](https://github.com/rudderlabs/rudder-config-schema/commit/fae32ff1d659308effc2b2a83034006abc1d9dfd))
* mixpanel session replay ([#1760](https://github.com/rudderlabs/rudder-config-schema/issues/1760)) ([c6c2124](https://github.com/rudderlabs/rudder-config-schema/commit/c6c21249ffe4ef158e1f727043dcc9042ab8faaf))
* onboard mixpanel on new form builder ([#1733](https://github.com/rudderlabs/rudder-config-schema/issues/1733)) ([9e2d536](https://github.com/rudderlabs/rudder-config-schema/commit/9e2d536cba53e1d031cb5767d3867378d4489ef1))
* onboard tune destination ([#1744](https://github.com/rudderlabs/rudder-config-schema/issues/1744)) ([2565f39](https://github.com/rudderlabs/rudder-config-schema/commit/2565f39709cb581244257f4aaa43b57f0272b7da))
* onboarding intercom v2 destination ([#1655](https://github.com/rudderlabs/rudder-config-schema/issues/1655)) ([11494f2](https://github.com/rudderlabs/rudder-config-schema/commit/11494f2bbbe944b0e2a6263db990812440765128))
* snowpipe streaming ([#1688](https://github.com/rudderlabs/rudder-config-schema/issues/1688)) ([ae753c7](https://github.com/rudderlabs/rudder-config-schema/commit/ae753c7cc7d3a3e1bef00ad3b2f700841da3ce32))
* ssh config for RS and POSTGRES destinations ([#1751](https://github.com/rudderlabs/rudder-config-schema/issues/1751)) ([b7d98d2](https://github.com/rudderlabs/rudder-config-schema/commit/b7d98d2d034646fac05a6569af319bf78021f708))

## [1.96.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.95.1...v1.96.0) (2024-10-24)


### Features

* add sprig mobile device mode support ([#1764](https://github.com/rudderlabs/rudder-config-schema/issues/1764)) ([8f81c06](https://github.com/rudderlabs/rudder-config-schema/commit/8f81c06e4e6e1d50a064bf9322ea4c586c9918f5))

### [1.95.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.95.0...v1.95.1) (2024-10-14)


### Features

* posthog person profile option ([#1747](https://github.com/rudderlabs/rudder-config-schema/issues/1747)) ([03b918d](https://github.com/rudderlabs/rudder-config-schema/commit/03b918d3f7454f432df494106a4130b40cd68152))


### Bug Fixes

* http destination fixes ([#1740](https://github.com/rudderlabs/rudder-config-schema/issues/1740)) ([1c3809e](https://github.com/rudderlabs/rudder-config-schema/commit/1c3809e6530086534833ae27e26560aeb5c30482))

## [1.95.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.94.2...v1.95.0) (2024-10-09)


### Features

* add Iubenda support to ga4 destination ([#1691](https://github.com/rudderlabs/rudder-config-schema/issues/1691)) ([2ef7ae4](https://github.com/rudderlabs/rudder-config-schema/commit/2ef7ae497b3bad172024d1eeb54beb223ddf296a))
* added test cases ([#1659](https://github.com/rudderlabs/rudder-config-schema/issues/1659)) ([6339410](https://github.com/rudderlabs/rudder-config-schema/commit/6339410ecec4f6739df44383b866b82662642ae6))
* onboard Amazon Audience ([#1667](https://github.com/rudderlabs/rudder-config-schema/issues/1667)) ([d841adf](https://github.com/rudderlabs/rudder-config-schema/commit/d841adfc5103978a6a83412a51a00f87a9b7f28f))


### Bug Fixes

* add new field for list of props ([#1734](https://github.com/rudderlabs/rudder-config-schema/issues/1734)) ([d45386b](https://github.com/rudderlabs/rudder-config-schema/commit/d45386b4081d0d910b078c073147257842b78772))
* webhook regex url ([#1743](https://github.com/rudderlabs/rudder-config-schema/issues/174)) ([3435280](https://github.com/rudderlabs/rudder-config-schema/commit/3435280b68b6dbf30bdeddc751143994ad07f3f4))

### [1.94.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.94.1...v1.94.2) (2024-10-04)


### Bug Fixes

* redshift serverless bq partitioning configuration changes ([#1730](https://github.com/rudderlabs/rudder-config-schema/issues/1730)) ([57563e1](https://github.com/rudderlabs/rudder-config-schema/commit/57563e193fd3a52609c8ddceeca243238db7a079))
* update image for singer zendesk support to v8.3.9 ([#1731](https://github.com/rudderlabs/rudder-config-schema/issues/1731)) ([a7b6d10](https://github.com/rudderlabs/rudder-config-schema/commit/a7b6d10dbcdbaaf660e32f3a72e7ca406ba980d4))
* webhook url regex to block ftp ([#1735](https://github.com/rudderlabs/rudder-config-schema/issues/1735)) ([92401fc](https://github.com/rudderlabs/rudder-config-schema/commit/92401fc02df8ebfacd43e327be62b5d0d8aac126))
* salesforce v2 sandbox config remove ([#1737](https://github.com/rudderlabs/rudder-config-schema/issues/1737)) ([7b93a38](https://github.com/rudderlabs/rudder-config-schema/commit/7b93a38a68743fd12cb13ea769c004e0a4f288b8))

### [1.94.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.94.0...v1.94.1) (2024-10-01)


### Bug Fixes

* revert redshift serverless bq partitioning configuration changes ([#1727](https://github.com/rudderlabs/rudder-config-schema/issues/1727)) ([f2011dc](https://github.com/rudderlabs/rudder-config-schema/commit/f2011dce9330e697eca5d9d762a11580cc28ea66))

## [1.94.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.93.1...v1.94.0) (2024-09-30)


### Features

* add 5 min and 15 min WH sync options, controlled by LOW_GRANULAR_WH_SYNC ff ([#1703](https://github.com/rudderlabs/rudder-config-schema/issues/1703)) ([21a5015](https://github.com/rudderlabs/rudder-config-schema/commit/21a50153194c6db5da563858953ae39ed638b662))
* adding cloud source and web source for lytics bulk ([#1685](https://github.com/rudderlabs/rudder-config-schema/issues/1685)) ([b2a433b](https://github.com/rudderlabs/rudder-config-schema/commit/b2a433b6f6515ef0818aaa0746225bc6c4f1049d))
* bq configurable partitions ([#1630](https://github.com/rudderlabs/rudder-config-schema/issues/1630)) ([a7e21e5](https://github.com/rudderlabs/rudder-config-schema/commit/a7e21e542e41c761c66394731772703ec48bb553))
* enable support for RN device mode in the Facebook App Events ([#1701](https://github.com/rudderlabs/rudder-config-schema/issues/1701)) ([a193c6e](https://github.com/rudderlabs/rudder-config-schema/commit/a193c6e518bf6c914a3c99656ea6d3c0aeb8d946))
* **fb_custom_audience:** hide particular fields from ui config when VDMv2 is enabled ([#1702](https://github.com/rudderlabs/rudder-config-schema/issues/1702)) ([1791773](https://github.com/rudderlabs/rudder-config-schema/commit/1791773d94da4872d5bd1d8d048cc6f07efe7e61))
* hide mixpanel service account settings ([#1714](https://github.com/rudderlabs/rudder-config-schema/issues/1714)) ([1f73739](https://github.com/rudderlabs/rudder-config-schema/commit/1f73739087e3e734cf83b360dee1b1c28f6d9528))
* redshift serverless ([#1710](https://github.com/rudderlabs/rudder-config-schema/issues/1710)) ([6ac3dd6](https://github.com/rudderlabs/rudder-config-schema/commit/6ac3dd6761bf7a3b1d9ac73c4540f14092fb5c21))


### Bug Fixes

* add `device` mode enum to FB App Events in reactnative schema.json ([#1707](https://github.com/rudderlabs/rudder-config-schema/issues/1707)) ([879b966](https://github.com/rudderlabs/rudder-config-schema/commit/879b966c39df9039f3e673ffb13b78ee126cd18a))
* fixing labels for snapchat conversion event mapping ([#1713](https://github.com/rudderlabs/rudder-config-schema/issues/1713)) ([4a00440](https://github.com/rudderlabs/rudder-config-schema/commit/4a0044014c043871b002404004e2de0895ad3421))
* **ga4_v2:** update ui-config.jt file to reflect consent management changes ([#1717](https://github.com/rudderlabs/rudder-config-schema/issues/1717)) ([103745a](https://github.com/rudderlabs/rudder-config-schema/commit/103745a8715b4e450d809812c21a67443473e0c2))
* legacy consent management fields data in lytics bulk upload destination ([5d4d116](https://github.com/rudderlabs/rudder-config-schema/commit/5d4d116cb7763e69b10ed2993e278b78039ca3a2))
* webhook url regex to restrict localhost and private ips ([#1696](https://github.com/rudderlabs/rudder-config-schema/issues/1696)) ([774bd43](https://github.com/rudderlabs/rudder-config-schema/commit/774bd43e43f0576e9d6e9b5e046ec19c1c13b7e9))
* webhook url regex to restrict private ipv6 ([#1705](https://github.com/rudderlabs/rudder-config-schema/issues/1705)) ([5b91bc7](https://github.com/rudderlabs/rudder-config-schema/commit/5b91bc7f841e830edefc2add80d1ba6b7a98d7d3))

### [1.93.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.93.0...v1.93.1) (2024-09-30)


### Bug Fixes

* **ga4_v2:** update ui-config.jt file to reflect consent management c… ([#1718](https://github.com/rudderlabs/rudder-config-schema/issues/1718)) ([7945c0c](https://github.com/rudderlabs/rudder-config-schema/commit/7945c0c1f98191233025c48ced580d8804369ecd))

## [1.93.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.92.1...v1.93.0) (2024-09-24)


### Features

* **fb_custom_audience:** hide particular fields from ui config when VDMv2 is enabled ([#1706](https://github.com/rudderlabs/rudder-config-schema/issues/1706)) ([016e822](https://github.com/rudderlabs/rudder-config-schema/commit/016e82250c08dfd0db12fdb107905a25a746a9e8))

### [1.92.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.92.0...v1.92.1) (2024-09-20)


### Bug Fixes

* kafka topic name regex ([#1698](https://github.com/rudderlabs/rudder-config-schema/issues/1698)) ([3583ce8](https://github.com/rudderlabs/rudder-config-schema/commit/3583ce8dcefead90ba10b7750bd5333e89dc41c3))
* set wunderkind accountId and instanceId as secret in ui ([#1697](https://github.com/rudderlabs/rudder-config-schema/issues/1697)) ([860a9bb](https://github.com/rudderlabs/rudder-config-schema/commit/860a9bb6e6e5d7aceacb83c6a0b7792e88705a71))

## [1.92.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.91.0...v1.92.0) (2024-09-19)


### Features

* make legacy consent management fields source specific ([#1692](https://github.com/rudderlabs/rudder-config-schema/issues/1692)) ([d46d632](https://github.com/rudderlabs/rudder-config-schema/commit/d46d6329755950c7431a4fb3017cb2f7f09cea3d))

## [1.91.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.90.2...v1.91.0) (2024-09-16)


### Features

* added sync behaviours for s3 ([#1666](https://github.com/rudderlabs/rudder-config-schema/issues/1666)) ([0408bf1](https://github.com/rudderlabs/rudder-config-schema/commit/0408bf166f8e4cb67cedeb9cc738bcc6d36bb2a6))
* deprecate connectionModes.mobileDevice and connectionModes.webDevice keys ([#1647](https://github.com/rudderlabs/rudder-config-schema/issues/1647)) ([7a65529](https://github.com/rudderlabs/rudder-config-schema/commit/7a655293c26aa1782d3ff20f6fefbc3ddd9ae7ec))
* **fb_custom_audience:** move FBCA to form builder v2 ([#1681](https://github.com/rudderlabs/rudder-config-schema/issues/1681)) ([eae00a1](https://github.com/rudderlabs/rudder-config-schema/commit/eae00a1f01d98f81c908ed3b3c558a2dbedbed2f))
* onboard X(Twiiter) Audience ([#1657](https://github.com/rudderlabs/rudder-config-schema/issues/1657)) ([130aae2](https://github.com/rudderlabs/rudder-config-schema/commit/130aae272dc71b725d28b7b744583950b59861e9))
* rearranged config fields to enhance UX ([#1661](https://github.com/rudderlabs/rudder-config-schema/issues/1661)) ([d03cf40](https://github.com/rudderlabs/rudder-config-schema/commit/d03cf404b6eb17a031ef2eba60c463f0e46422f5))
* replaced connectionModes.cloud with respective source type specific fields ([#1620](https://github.com/rudderlabs/rudder-config-schema/issues/1620)) ([4c804c4](https://github.com/rudderlabs/rudder-config-schema/commit/4c804c4ef5e4c0c844423b6fdde62419556ca9b2))


### Bug Fixes

* correct supported sources ([#1675](https://github.com/rudderlabs/rudder-config-schema/issues/1675)) ([2907281](https://github.com/rudderlabs/rudder-config-schema/commit/290728175249f8709e0771533209b0651c47c263))
* http schema to allow dynamic path variables ([#1670](https://github.com/rudderlabs/rudder-config-schema/issues/1670)) ([6ca9c3f](https://github.com/rudderlabs/rudder-config-schema/commit/6ca9c3f5618fdd73580a0e66ccaee1642007d161))

### [1.90.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.90.2...v1.90.3) (2024-09-13)


### Bug Fixes

* rename mixpanel api token to project token ([#1678](https://github.com/rudderlabs/rudder-config-schema/issues/1678)) ([17c63bf](https://github.com/rudderlabs/rudder-config-schema/commit/17c63bf9e3d3a5030b2afa14af1965d38fe8dcdb))

### [1.90.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.90.0...v1.90.2) (2024-09-10)


### Bug Fixes

* **iterable:** remove enum and default for closeButtonPosition field ([de36c4d](https://github.com/rudderlabs/rudder-config-schema/commit/de36c4d61921b6a89649a45ca585e6dd37fec8c5))

### [1.90.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.90.0...v1.90.1) (2024-09-06)

## [1.90.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.89.0...v1.90.0) (2024-09-02)


### Features

* onboarding lytics bulk upload ([#1611](https://github.com/rudderlabs/rudder-config-schema/issues/1611)) ([d5d6d9c](https://github.com/rudderlabs/rudder-config-schema/commit/d5d6d9cd3157739e9073329b3225424d2d6165e4))
* update webhook v2 ui label ([#1652](https://github.com/rudderlabs/rudder-config-schema/issues/1652)) ([a7dc8d7](https://github.com/rudderlabs/rudder-config-schema/commit/a7dc8d7976a0ea2bb9b6cd5af82524e382ad8685))
* webhook v2 ([#1610](https://github.com/rudderlabs/rudder-config-schema/issues/1610)) ([856736a](https://github.com/rudderlabs/rudder-config-schema/commit/856736a3d674af59e59c487997ae86af40624fe0))


### Bug Fixes

* npm vulnerabilities ([593de69](https://github.com/rudderlabs/rudder-config-schema/commit/593de692ea2ccfcf54c70a935ac02cd15f2c10c3))

## [1.89.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.88.0...v1.89.0) (2024-08-27)


### Features

* make legacy consent management fields source type specific ([#1642](https://github.com/rudderlabs/rudder-config-schema/issues/1642)) ([e429505](https://github.com/rudderlabs/rudder-config-schema/commit/e429505e92f2e3da65a4bd52fc1ffd2abdb17875))


### Bug Fixes

* stale config report format ([cbb1f29](https://github.com/rudderlabs/rudder-config-schema/commit/cbb1f2912628d00afb52d776441ebe6f444e81a9))

## [1.88.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.87.2...v1.88.0) (2024-08-27)


### Features

* add audience support for sfmc destination ([#1639](https://github.com/rudderlabs/rudder-config-schema/issues/1639)) ([2c2ad3b](https://github.com/rudderlabs/rudder-config-schema/commit/2c2ad3b0cfa3ab8efa2b3a5311cbd7452c02ae15))

### [1.87.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.87.1...v1.87.2) (2024-08-26)


### Bug Fixes

* remove wrong conf from snapchat conversion and add for custom aud ([c5b1097](https://github.com/rudderlabs/rudder-config-schema/commit/c5b1097832efb29e0c4ff1b21fe73f3505b9a128))

### [1.87.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.87.0...v1.87.1) (2024-08-26)


### Bug Fixes

* snapchat custom audience support ([#1631](https://github.com/rudderlabs/rudder-config-schema/issues/1631)) ([fd6b978](https://github.com/rudderlabs/rudder-config-schema/commit/fd6b97870643b44b70feebb17d5fe83ad60959ea))

## [1.87.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.86.1...v1.87.0) (2024-08-20)


### Features

* enable vdm for sfmc ([efc4ad2](https://github.com/rudderlabs/rudder-config-schema/commit/efc4ad2901e6d2b443c6279f21c3e4e31fd755fd))
* iam support for redshift source ([#1613](https://github.com/rudderlabs/rudder-config-schema/issues/1613)) ([31c97ec](https://github.com/rudderlabs/rudder-config-schema/commit/31c97ec001fc8f4b45f006075aea5f285b2bb419))
* iam support for redshift source ([#1619](https://github.com/rudderlabs/rudder-config-schema/issues/1619)) ([c5195cb](https://github.com/rudderlabs/rudder-config-schema/commit/c5195cb8b7ca695aa8918679bf5ba588f739a87b))

### [1.86.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.86.0...v1.86.1) (2024-08-14)


### Bug Fixes

* facebook-singer-version-update ([c2e85d4](https://github.com/rudderlabs/rudder-config-schema/commit/c2e85d46eae5ca42ccb1d5c72d53e0091a8fc761))

## [1.86.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.85.0...v1.86.0) (2024-08-09)


### Features

* dont run validations on sources ([#1585](https://github.com/rudderlabs/rudder-config-schema/issues/1585)) ([e02a585](https://github.com/rudderlabs/rudder-config-schema/commit/e02a585b4d6bd2ff763f369ffd15d149399f6860))


### Bug Fixes

* update test.yml ([#1612](https://github.com/rudderlabs/rudder-config-schema/issues/1612)) ([2ec8bda](https://github.com/rudderlabs/rudder-config-schema/commit/2ec8bdaf55086614ac9455508c6f64def0ec4447))

## [1.85.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.84.0...v1.85.0) (2024-08-05)


### Features

* criteo add support for multiple hash methods ([#1587](https://github.com/rudderlabs/rudder-config-schema/issues/1587)) ([b4eab9a](https://github.com/rudderlabs/rudder-config-schema/commit/b4eab9aac8191f9ba575b544ed17b8faeb48a891))
* enable salesforce v2 ([#1601](https://github.com/rudderlabs/rudder-config-schema/issues/1601)) ([efc5b80](https://github.com/rudderlabs/rudder-config-schema/commit/efc5b8006594705d2eb3bb3fe48fa4d32cd16ca6))
* onboard cordial source ([#1570](https://github.com/rudderlabs/rudder-config-schema/issues/1570)) ([fbaf1f6](https://github.com/rudderlabs/rudder-config-schema/commit/fbaf1f6da7de5978843b9d431a72df5f1f22b091))
* add unity source support in Singular, add match_id config ([#1602](https://github.com/rudderlabs/rudder-config-schema/issues/1602)) ([c9626b3](https://github.com/rudderlabs/rudder-config-schema/commit/c9626b38ca414ff770f05bd23f96261a70c10028))


### Bug Fixes

* ga4 ui label ([#1599](https://github.com/rudderlabs/rudder-config-schema/issues/1599)) ([a958af3](https://github.com/rudderlabs/rudder-config-schema/commit/a958af3b5fb12d817232836762dc7ca9042ca31c))
* updated default auth type for snowflake source ([#1586](https://github.com/rudderlabs/rudder-config-schema/issues/1586)) ([fc0f303](https://github.com/rudderlabs/rudder-config-schema/commit/fc0f3033067d9e1cce3f18e102c17c7dd4e436fb))

## [1.84.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.83.3...v1.84.0) (2024-08-01)


### Features

* ga4 updates ([#1596](https://github.com/rudderlabs/rudder-config-schema/issues/1596)) ([ac28792](https://github.com/rudderlabs/rudder-config-schema/commit/ac287923b00e4f96bd21d306dd89ddd5c74e7ba3))

### [1.83.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.83.1...v1.83.3) (2024-07-31)


### Bug Fixes

* update sdk base url for ga4 hybrid mode ([#1588](https://github.com/rudderlabs/rudder-config-schema/issues/1588)) ([bccadc9](https://github.com/rudderlabs/rudder-config-schema/commit/bccadc9a3b631d45dcfc1ca49fd32b3d230d7f9c))

### [1.83.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.83.1...v1.83.2) (2024-07-30)

### [1.83.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.83.0...v1.83.1) (2024-07-25)


### Features

* feat: cordial source ([#1575](https://github.com/rudderlabs/rudder-integrations-config/pull/1575)) ([83e3313](https://github.com/rudderlabs/rudder-integrations-config/commit/83e331334859bbfc2b9d0e6f2deb2c36e29fc2cf))

## [1.83.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.82.1...v1.83.0) (2024-07-22)


### Features

* added syncFilesReport in options for s3 source ([#1550](https://github.com/rudderlabs/rudder-config-schema/issues/1550)) ([ed432b0](https://github.com/rudderlabs/rudder-config-schema/commit/ed432b0c2d86098d441783c7ecfa3e935e5ba165))
* braze source event mapping ([#1560](https://github.com/rudderlabs/rudder-config-schema/issues/1560)) ([339a898](https://github.com/rudderlabs/rudder-config-schema/commit/339a8986fe0ddcb079a14e89424a13f4bc87747e))
* onboard cordial destination ([#1558](https://github.com/rudderlabs/rudder-config-schema/issues/1558)) ([e9f2b33](https://github.com/rudderlabs/rudder-config-schema/commit/e9f2b33dc79e575413ae1b55cf096b9db580d59c))
* onboard zoho ([#1528](https://github.com/rudderlabs/rudder-config-schema/issues/1528)) ([e9ea507](https://github.com/rudderlabs/rudder-config-schema/commit/e9ea507e80ef778d5592409c8aeea6d57365ee29))
* onboarded XPixel Integration ([#1545](https://github.com/rudderlabs/rudder-config-schema/issues/1545)) ([a2f297c](https://github.com/rudderlabs/rudder-config-schema/commit/a2f297c0562f1daa38a1d022354b2c8d7244a36d))
* use autoComplete in ga4v2 ([#1557](https://github.com/rudderlabs/rudder-config-schema/issues/1557)) ([0e1320d](https://github.com/rudderlabs/rudder-config-schema/commit/0e1320d17592738a44b7f755f845c40181a2d758))


### Bug Fixes

* typo for rudder ([#1551](https://github.com/rudderlabs/rudder-config-schema/issues/1551)) ([4b6e5e7](https://github.com/rudderlabs/rudder-config-schema/commit/4b6e5e74568876dde0a918cd2811ef3e95daa3b1))

### [1.82.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.82.0...v1.82.1) (2024-07-22)


### Bug Fixes

* add support for shopify source for braze purchase config ([586648d](https://github.com/rudderlabs/rudder-config-schema/commit/586648d1a1331328d925e018c1d2d5e484abfa45))
* make clientId override default false for old ga4 and non existant for new ga4 ([fdd1794](https://github.com/rudderlabs/rudder-config-schema/commit/fdd17945723488e09e1193d6ad8adf06a2a66b6f))

## [1.82.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.81.0...v1.82.0) (2024-07-18)


### Features

* enable router for fb_custom_audience ([#1554](https://github.com/rudderlabs/rudder-config-schema/issues/1554)) ([40afb26](https://github.com/rudderlabs/rudder-config-schema/commit/40afb26fe3242689f0511491e091eacb285fa475))

## [1.81.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.80.0...v1.81.0) (2024-07-17)


### Features

* introduce klaviyo v2 dropdown option ([#1546](https://github.com/rudderlabs/rudder-config-schema/issues/1546)) ([d4792c2](https://github.com/rudderlabs/rudder-config-schema/commit/d4792c2338db52d52d2cd7e240e3c323e9bffd17))

## [1.80.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.79.0...v1.80.0) (2024-07-10)


### Features

* moved nestedSelect component into initial setup in GA4_V2 ([#1527](https://github.com/rudderlabs/rudder-config-schema/issues/1527)) ([5c355d4](https://github.com/rudderlabs/rudder-config-schema/commit/5c355d460dd3e14436d238837f0deecacc79f375))

## [1.79.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.78.0...v1.79.0) (2024-07-08)


### Features

* onboard new custom destination: wunderkind ([#1457](https://github.com/rudderlabs/rudder-config-schema/issues/1457)) ([b992a4e](https://github.com/rudderlabs/rudder-config-schema/commit/b992a4e456effc6b3f112d5b284fa4c9abe59404))
* use klaviyo image v8.3.0 etl-310 ([#1521](https://github.com/rudderlabs/rudder-config-schema/issues/1521)) ([0c2e249](https://github.com/rudderlabs/rudder-config-schema/commit/0c2e249431cd9ac1ed4843590d7a1d52837fa45c))


### Bug Fixes

* update zendesk support streams ([#1520](https://github.com/rudderlabs/rudder-config-schema/issues/1520)) ([80b8e4b](https://github.com/rudderlabs/rudder-config-schema/commit/80b8e4b08392288ad1d6731401f2a16b53dfce4d))

## [1.78.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.77.5...v1.78.0) (2024-07-01)


### Features

* added GCM support for 5 destinations - Batch 10 ([#1480](https://github.com/rudderlabs/rudder-config-schema/issues/1480)) ([4340084](https://github.com/rudderlabs/rudder-config-schema/commit/434008474677c0e7ea6335cf3fa00df2b550f1c3))
* added GCM support for 5 destinations - Batch 11 ([#1483](https://github.com/rudderlabs/rudder-config-schema/issues/1483)) ([53fee90](https://github.com/rudderlabs/rudder-config-schema/commit/53fee906a954fb95851beb0d202c2a84d68e6a02))
* added GCM support for 5 destinations - Batch 12 ([#1487](https://github.com/rudderlabs/rudder-config-schema/issues/1487)) ([55af8c7](https://github.com/rudderlabs/rudder-config-schema/commit/55af8c7f66fdfb26b3bc436d2122916ae42729dc))
* added GCM support for 5 destinations - Batch 13 ([#1488](https://github.com/rudderlabs/rudder-config-schema/issues/1488)) ([af7909f](https://github.com/rudderlabs/rudder-config-schema/commit/af7909f7f7f5a40beaf04104d74eca930d143d42))
* added GCM support for 5 destinations - Batch 14 ([#1489](https://github.com/rudderlabs/rudder-config-schema/issues/1489)) ([ae45d1b](https://github.com/rudderlabs/rudder-config-schema/commit/ae45d1b96414142aedbbd6044710b065f088a863))
* added GCM support for 5 destinations - Batch 15 ([#1490](https://github.com/rudderlabs/rudder-config-schema/issues/1490)) ([5871961](https://github.com/rudderlabs/rudder-config-schema/commit/5871961add908033a53436459cb2f63e56bc1072))
* added GCM support for 5 destinations - Batch 16 ([#1492](https://github.com/rudderlabs/rudder-config-schema/issues/1492)) ([a538556](https://github.com/rudderlabs/rudder-config-schema/commit/a538556b7ba6042eb979b1ddd6356c066732e1e5))
* added GCM support for 5 destinations - Batch 17 ([#1494](https://github.com/rudderlabs/rudder-config-schema/issues/1494)) ([6f20dea](https://github.com/rudderlabs/rudder-config-schema/commit/6f20dea9cc4d2c7b70d728761c57ce44f449c79d))
* added GCM support for 5 destinations - Batch 18 ([#1495](https://github.com/rudderlabs/rudder-config-schema/issues/1495)) ([2bd407f](https://github.com/rudderlabs/rudder-config-schema/commit/2bd407f2ec6f01b8c521b233a297b1047b46b035))
* added GCM support for 5 destinations - Batch 19 ([#1496](https://github.com/rudderlabs/rudder-config-schema/issues/1496)) ([e6b6437](https://github.com/rudderlabs/rudder-config-schema/commit/e6b6437d4887be5d0b255afb4c0f1c7220540355))
* added GCM support for 5 destinations - Batch 20 ([#1497](https://github.com/rudderlabs/rudder-config-schema/issues/1497)) ([db221d4](https://github.com/rudderlabs/rudder-config-schema/commit/db221d4124c464bba05b9dbb2d25a0b08492f252))
* added GCM support for 5 destinations - Batch 21 ([#1498](https://github.com/rudderlabs/rudder-config-schema/issues/1498)) ([bedc97f](https://github.com/rudderlabs/rudder-config-schema/commit/bedc97f015cc485b2035c518a5f2e12194b0da51))
* added GCM support for 5 destinations - Batch 22 ([#1501](https://github.com/rudderlabs/rudder-config-schema/issues/1501)) ([7360b6e](https://github.com/rudderlabs/rudder-config-schema/commit/7360b6e802d35dfd1d52b8ce3ba41ed15c9f268d))
* added GCM support for 5 destinations - Batch 23 ([#1502](https://github.com/rudderlabs/rudder-config-schema/issues/1502)) ([fb53441](https://github.com/rudderlabs/rudder-config-schema/commit/fb53441eba682d78e531cc7b5e94f7e18352a14a))
* added GCM support for 5 destinations - Batch 24 ([#1503](https://github.com/rudderlabs/rudder-config-schema/issues/1503)) ([390288d](https://github.com/rudderlabs/rudder-config-schema/commit/390288d6988bf6e1b019e04c4cecc1b3406d5728))
* added GCM support for 5 destinations - Batch 25 ([#1504](https://github.com/rudderlabs/rudder-config-schema/issues/1504)) ([6cf3eec](https://github.com/rudderlabs/rudder-config-schema/commit/6cf3eecb84cddab37ab3a5572b3ed0416df1854a))
* added GCM support for 5 destinations - Batch 26 ([#1506](https://github.com/rudderlabs/rudder-config-schema/issues/1506)) ([7069b4d](https://github.com/rudderlabs/rudder-config-schema/commit/7069b4d3005a1386a6e6bec67c611670b79a24b0))
* added GCM support for 5 destinations - Batch 27 ([#1508](https://github.com/rudderlabs/rudder-config-schema/issues/1508)) ([b0542f3](https://github.com/rudderlabs/rudder-config-schema/commit/b0542f36753727327d7ae5cd06e17cf02e30105d))
* added GCM support for 5 destinations - Batch 28 ([#1510](https://github.com/rudderlabs/rudder-config-schema/issues/1510)) ([5daa43c](https://github.com/rudderlabs/rudder-config-schema/commit/5daa43caa328344d3cac14604feac65c423356d2))
* added GCM support for 5 destinations - Batch 29 ([#1511](https://github.com/rudderlabs/rudder-config-schema/issues/1511)) ([acf8eee](https://github.com/rudderlabs/rudder-config-schema/commit/acf8eeea902bc24649aa4448723d9cd8ddacf05f))
* added GCM support for 5 destinations - Batch 8 ([#1434](https://github.com/rudderlabs/rudder-config-schema/issues/1434)) ([0200d89](https://github.com/rudderlabs/rudder-config-schema/commit/0200d89df2830e6bea8deabe7037101eb2918a6c))
* added GCM support for 5 destinations - Batch 9 ([#1435](https://github.com/rudderlabs/rudder-config-schema/issues/1435)) ([e80d714](https://github.com/rudderlabs/rudder-config-schema/commit/e80d7148abf98034ebd51de5f5d2f5b03cfef36b))
* added GCM support for Airship destination ([#1361](https://github.com/rudderlabs/rudder-config-schema/issues/1361)) ([41feb43](https://github.com/rudderlabs/rudder-config-schema/commit/41feb431702e2ae56ae017e878fedb9581039764))
* added GCM support for Algolia Insights destination ([#1362](https://github.com/rudderlabs/rudder-config-schema/issues/1362)) ([16a70ed](https://github.com/rudderlabs/rudder-config-schema/commit/16a70eda8cc0cc73a38e0d8ede9d2a510f76049e))
* added GCM support for Amazon Kinesis destination ([#1364](https://github.com/rudderlabs/rudder-config-schema/issues/1364)) ([cc08e84](https://github.com/rudderlabs/rudder-config-schema/commit/cc08e849d80b61ba0642311d501437e82d8accee))
* added GCM support for Amazon Kinesis Firehose destination ([#1366](https://github.com/rudderlabs/rudder-config-schema/issues/1366)) ([aabaa44](https://github.com/rudderlabs/rudder-config-schema/commit/aabaa44575ac25a29afae131e0125b7808a3167a))
* added GCM support for Apache Kafka destination ([#1367](https://github.com/rudderlabs/rudder-config-schema/issues/1367)) ([b85bb29](https://github.com/rudderlabs/rudder-config-schema/commit/b85bb29fefbb3e539b877336d558bf5c9701583f))
* added GCM support for App Center destination ([#1375](https://github.com/rudderlabs/rudder-config-schema/issues/1375)) ([0a3ef1e](https://github.com/rudderlabs/rudder-config-schema/commit/0a3ef1e3d09032d99611a2a476d8acf1cc9d7925))
* added GCM support for Attentive Tag destination ([#1377](https://github.com/rudderlabs/rudder-config-schema/issues/1377)) ([908382e](https://github.com/rudderlabs/rudder-config-schema/commit/908382e14cc5ed120b1fe9e1e094ed6ca5fe63a3))
* added GCM support for Attribution destination ([#1381](https://github.com/rudderlabs/rudder-config-schema/issues/1381)) ([dbf1b31](https://github.com/rudderlabs/rudder-config-schema/commit/dbf1b311c7127a9f0250c2299ad26141c214a859))
* added GCM support for Autopilot destination ([#1382](https://github.com/rudderlabs/rudder-config-schema/issues/1382)) ([3d2947b](https://github.com/rudderlabs/rudder-config-schema/commit/3d2947b275a628ba193881a77ffb8777b7e6b872))
* added GCM support for Awin destination ([#1402](https://github.com/rudderlabs/rudder-config-schema/issues/1402)) ([4a3beab](https://github.com/rudderlabs/rudder-config-schema/commit/4a3beab87937c309b92fd5ae41d6f8f941faceb2))
* added GCM support for AWS EventBridge destination ([#1403](https://github.com/rudderlabs/rudder-config-schema/issues/1403)) ([6a83035](https://github.com/rudderlabs/rudder-config-schema/commit/6a8303560ee5be1f322843f537a6d8099b25d249))
* added GCM support for AWS Lambda destination ([#1404](https://github.com/rudderlabs/rudder-config-schema/issues/1404)) ([f8f7f84](https://github.com/rudderlabs/rudder-config-schema/commit/f8f7f846b0be1c73065798fa4c221a350ccfdf89))
* added GCM support for AWS Personalize destination ([#1405](https://github.com/rudderlabs/rudder-config-schema/issues/1405)) ([37cfd43](https://github.com/rudderlabs/rudder-config-schema/commit/37cfd439684d362da27f999186c3db9b9ce43605))
* added GCM support for Axeptio destination ([#1406](https://github.com/rudderlabs/rudder-config-schema/issues/1406)) ([fded3eb](https://github.com/rudderlabs/rudder-config-schema/commit/fded3eb29233000834d206b8f464881baa0bb576))
* added GCM support for Azure Blob Storage destination ([#1408](https://github.com/rudderlabs/rudder-config-schema/issues/1408)) ([8913571](https://github.com/rudderlabs/rudder-config-schema/commit/8913571469a3aec134aabc3204f3310b6dcf8c05))
* added GCM support for Azure Deltalake destination ([#1409](https://github.com/rudderlabs/rudder-config-schema/issues/1409)) ([3d6380e](https://github.com/rudderlabs/rudder-config-schema/commit/3d6380e4a7c3780b61acfe3705c7e3bfd9dbab4f))
* added GCM support for Azure Event Hub destination ([#1410](https://github.com/rudderlabs/rudder-config-schema/issues/1410)) ([46ea8e1](https://github.com/rudderlabs/rudder-config-schema/commit/46ea8e1637952e27d3f8ab9b4ebf0ead17cd7773))
* added GCM support for Azure Synapse destination ([#1411](https://github.com/rudderlabs/rudder-config-schema/issues/1411)) ([fcb0dfd](https://github.com/rudderlabs/rudder-config-schema/commit/fcb0dfd6a2b3c837b58c5251460742cba9f58b7e))
* added GCM support for Bigquery destination ([#1412](https://github.com/rudderlabs/rudder-config-schema/issues/1412)) ([818b7db](https://github.com/rudderlabs/rudder-config-schema/commit/818b7db99fcd0053493354a03b9f711aa8e619df))
* added GCM support for BingAds Audience destination ([#1413](https://github.com/rudderlabs/rudder-config-schema/issues/1413)) ([bc0e543](https://github.com/rudderlabs/rudder-config-schema/commit/bc0e54317c0743ae31639c9b6b6e6474cb0a6ac6))
* added GCM support for bloomreach destination ([#1414](https://github.com/rudderlabs/rudder-config-schema/issues/1414)) ([605f312](https://github.com/rudderlabs/rudder-config-schema/commit/605f312962bcf044d3570e2ac9fad5abe0107691))
* added GCM support for Bluecore destination ([#1415](https://github.com/rudderlabs/rudder-config-schema/issues/1415)) ([4373487](https://github.com/rudderlabs/rudder-config-schema/commit/43734876ad67c538b7a83654693ea2ce99320cbc))
* added GCM support for Blueshift destination ([#1416](https://github.com/rudderlabs/rudder-config-schema/issues/1416)) ([b46838a](https://github.com/rudderlabs/rudder-config-schema/commit/b46838af31db012f1d7cac935e385dddcab7a425))
* added GCM support for Branch Metrics destination ([#1417](https://github.com/rudderlabs/rudder-config-schema/issues/1417)) ([b28b0fe](https://github.com/rudderlabs/rudder-config-schema/commit/b28b0fece79bc6048391c4fce1a6415a3e066718))
* added GCM support for Facebook App Events ([#1352](https://github.com/rudderlabs/rudder-config-schema/issues/1352)) ([92d2331](https://github.com/rudderlabs/rudder-config-schema/commit/92d2331de4d9df516c9091f64b872036537b3e53))
* added GCM support for Indicative destination ([#1360](https://github.com/rudderlabs/rudder-config-schema/issues/1360)) ([08a8f5a](https://github.com/rudderlabs/rudder-config-schema/commit/08a8f5af1bb15ca7de1bcf6b22f021f96b70cdb6))
* added GCM support for Iterable destination ([#1356](https://github.com/rudderlabs/rudder-config-schema/issues/1356)) ([a943ab0](https://github.com/rudderlabs/rudder-config-schema/commit/a943ab080713aadb6841a4209d6a9216413ffb2b))
* added GCM support for MoEngage destination ([#1357](https://github.com/rudderlabs/rudder-config-schema/issues/1357)) ([c913fb6](https://github.com/rudderlabs/rudder-config-schema/commit/c913fb628f1f64f94977e0193b42ec8ad9ee52e1))
* added support for key pair authentication option for snowflake source ([#1476](https://github.com/rudderlabs/rudder-config-schema/issues/1476)) ([2d0e97a](https://github.com/rudderlabs/rudder-config-schema/commit/2d0e97aed5eb63ae6859416823cc0708578ebdb5))
* cm360 enhanced conversions ([#1407](https://github.com/rudderlabs/rudder-config-schema/issues/1407)) ([6b98436](https://github.com/rudderlabs/rudder-config-schema/commit/6b9843688faae40d96148e8fedf4abbd534b1a16))
* counting method support for dcm floodlight ([#1424](https://github.com/rudderlabs/rudder-config-schema/issues/1424)) ([5697d35](https://github.com/rudderlabs/rudder-config-schema/commit/5697d35958da9755332b3061fd7f4ddeef7bc0b0))
* make connection mode to auth type ([#1478](https://github.com/rudderlabs/rudder-config-schema/issues/1478)) ([cd115e4](https://github.com/rudderlabs/rudder-config-schema/commit/cd115e41640db4314703a568bf8e3ae2062b8da1))
* onboard source closeCRM ([#1479](https://github.com/rudderlabs/rudder-config-schema/issues/1479)) ([05fdb01](https://github.com/rudderlabs/rudder-config-schema/commit/05fdb019575a0911c9da1bee203e2cc207d0f238))
* onboarding clicksend ([#1464](https://github.com/rudderlabs/rudder-config-schema/issues/1464)) ([7043913](https://github.com/rudderlabs/rudder-config-schema/commit/70439133cf813cec51cf9377ecfd2f3607f96ef4))
* updated bingAds schema and testCases ([#1472](https://github.com/rudderlabs/rudder-config-schema/issues/1472)) ([c2d2c19](https://github.com/rudderlabs/rudder-config-schema/commit/c2d2c1934c565ebe8af8b68d18f011b7df0e579c))
* updated schema and testCases for 3 destinations ([#1482](https://github.com/rudderlabs/rudder-config-schema/issues/1482)) ([ddb344e](https://github.com/rudderlabs/rudder-config-schema/commit/ddb344e6983921aa739f01a217776828b2c8339d))


### Bug Fixes

* ga4 cm defaults ([#1513](https://github.com/rudderlabs/rudder-config-schema/issues/1513)) ([526dd7c](https://github.com/rudderlabs/rudder-config-schema/commit/526dd7c442248b3c774bab651a776eadb3963e3e))
* update default for config ([#1505](https://github.com/rudderlabs/rudder-config-schema/issues/1505)) ([fbad3a0](https://github.com/rudderlabs/rudder-config-schema/commit/fbad3a0eb3f7019880b7ee874d7f89b9a7d39502))

### [1.77.5](https://github.com/rudderlabs/rudder-config-schema/compare/v1.77.4...v1.77.5) (2024-06-25)


### Bug Fixes

* enhancement: onboard user API for onesignal ([#1460](https://github.com/rudderlabs/rudder-config-schema/issues/1460)) ([b2c8e58](https://github.com/rudderlabs/rudder-config-schema/commit/b2c8e58eb7301778e7739388d4cb7bef1fbaa894))

### [1.77.4](https://github.com/rudderlabs/rudder-config-schema/compare/v1.77.3...v1.77.4) (2024-06-20)


### Bug Fixes

* snowflake key pair authentication for warehouse destination ([858a23b](https://github.com/rudderlabs/rudder-config-schema/commit/858a23b06cd48919a95f7c6ea8c71e92b4622fd4))

### [1.77.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.77.2...v1.77.3) (2024-06-19)


### Bug Fixes

* fix connectionMode preRequisite condition for braze ([754c649](https://github.com/rudderlabs/rudder-config-schema/commit/754c649bcc423c58ccef92245971d13f2ef37cfc))

### [1.77.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.77.1...v1.77.2) (2024-06-19)


### Bug Fixes

* braze config wh source ([#1465](https://github.com/rudderlabs/rudder-config-schema/issues/1465)) ([fdb5125](https://github.com/rudderlabs/rudder-config-schema/commit/fdb5125c01c20f42cbb3111c7ebc58e2ede612f2))

### [1.77.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.77.0...v1.77.1) (2024-06-14)


### Bug Fixes

* integration config for customerio ([#1469](https://github.com/rudderlabs/rudder-config-schema/issues/1469)) ([94463e7](https://github.com/rudderlabs/rudder-config-schema/commit/94463e7ffaf2c6233cba406c4987860bbd871ede))

## [1.77.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.76.0...v1.77.0) (2024-06-14)


### Features

* added device-mode support for customer.io ([#1430](https://github.com/rudderlabs/rudder-config-schema/issues/1430)) ([1e7545a](https://github.com/rudderlabs/rudder-config-schema/commit/1e7545a86c85314997dda0c5852a0df08755a603))
* added GCM support for Amplitude ([#1455](https://github.com/rudderlabs/rudder-config-schema/issues/1455)) ([8bd8915](https://github.com/rudderlabs/rudder-config-schema/commit/8bd891512d59151c3a10b45252cc6dc93a2bf0b7))

## [1.76.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.75.2...v1.76.0) (2024-06-10)


### Features

* added GCM support for 5 destinations - Batch 1 ([#1419](https://github.com/rudderlabs/rudder-config-schema/issues/1419)) ([146be7e](https://github.com/rudderlabs/rudder-config-schema/commit/146be7e7d183c1758706a7871d0a784da932b34c))
* added GCM support for 5 destinations - Batch 2 ([#1420](https://github.com/rudderlabs/rudder-config-schema/issues/1420)) ([d726ac5](https://github.com/rudderlabs/rudder-config-schema/commit/d726ac50055e4e7f2a0b87d1cc90234ffc1abf9d))
* added GCM support for 5 destinations - Batch 3 ([#1422](https://github.com/rudderlabs/rudder-config-schema/issues/1422)) ([ccd4393](https://github.com/rudderlabs/rudder-config-schema/commit/ccd43933f52bc25b9ba840ffc38a828309ff551a))
* added GCM support for 5 destinations - Batch 4 ([#1425](https://github.com/rudderlabs/rudder-config-schema/issues/1425)) ([f647ced](https://github.com/rudderlabs/rudder-config-schema/commit/f647ced7d68b93189ae0a764ff678db8539bd090))
* added GCM support for 5 destinations - Batch 5 ([#1426](https://github.com/rudderlabs/rudder-config-schema/issues/1426)) ([8f8bb25](https://github.com/rudderlabs/rudder-config-schema/commit/8f8bb25bf4d7b7fb6286bbb348366837c84a9b51))
* added GCM support for 5 destinations - Batch 6 ([#1431](https://github.com/rudderlabs/rudder-config-schema/issues/1431)) ([7ed3664](https://github.com/rudderlabs/rudder-config-schema/commit/7ed3664d14bc9a3e9e6dcffbd8d13ea07823584a))
* added GCM support for 5 destinations - Batch 7 ([#1433](https://github.com/rudderlabs/rudder-config-schema/issues/1433)) ([1d9136c](https://github.com/rudderlabs/rudder-config-schema/commit/1d9136c96375c34feda9860f4c4415d78093a31f))
* adding s2s key for appsflyer ([#1427](https://github.com/rudderlabs/rudder-config-schema/issues/1427)) ([c386e28](https://github.com/rudderlabs/rudder-config-schema/commit/c386e287d88858340e33987c29a5973016d978e2))
* new singer klaviyo source for the latest API ([#1437](https://github.com/rudderlabs/rudder-config-schema/issues/1437)) ([10c2230](https://github.com/rudderlabs/rudder-config-schema/commit/10c22309fdb72e3a4dde5e96410d7b74c899bd0f))

### [1.75.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.75.1...v1.75.2) (2024-06-06)


### Bug Fixes

* facebook custom audience schema issue ([#1447](https://github.com/rudderlabs/rudder-config-schema/issues/1447)) ([a16b9a9](https://github.com/rudderlabs/rudder-config-schema/commit/a16b9a9b8a646d619f4dd31b4b250da21f53daf1))

### [1.75.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.75.0...v1.75.1) (2024-06-03)


### Bug Fixes

* emarsys track call event mapping fix ([#1440](https://github.com/rudderlabs/rudder-config-schema/issues/1440)) ([f579c1e](https://github.com/rudderlabs/rudder-config-schema/commit/f579c1e60ee24c060a38ef43934c0f116f63f10e))

## [1.75.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.74.0...v1.75.0) (2024-05-27)


### Features
* onboard klaviyo bulk upload destination ([#1432](https://github.com/rudderlabs/rudder-config-schema/issues/1432)) ([d24bec3](https://github.com/rudderlabs/rudder-config-schema/commit/d24bec329776ca0e068f6a419a7d1db470421304))
* added GCM support for Appcues destination ([#1376](https://github.com/rudderlabs/rudder-config-schema/issues/1376)) ([e017424](https://github.com/rudderlabs/rudder-config-schema/commit/e0174248d959977d477e408a953c996542efa7f4))
* added GCM support for BigQuery Stream destination ([#1397](https://github.com/rudderlabs/rudder-config-schema/issues/1397)) ([37586af](https://github.com/rudderlabs/rudder-config-schema/commit/37586af077087f415e90d367e7b443a294c2dcdd))
* added GCM support for BingAds destination ([#1393](https://github.com/rudderlabs/rudder-config-schema/issues/1393)) ([bf5f781](https://github.com/rudderlabs/rudder-config-schema/commit/bf5f781eb34195d47c41c703da0b371ac10fe173))
* added GCM support for Deltalake destination ([#1400](https://github.com/rudderlabs/rudder-config-schema/issues/1400)) ([31006de](https://github.com/rudderlabs/rudder-config-schema/commit/31006dee2c87843311f79eb77727b7db471bcb97))
* added GCM support for Freshsales destination ([#1392](https://github.com/rudderlabs/rudder-config-schema/issues/1392)) ([8d8e8fb](https://github.com/rudderlabs/rudder-config-schema/commit/8d8e8fb204bcf65110a65afe86f0af416ae7248f))
* added GCM support for Google Ads destination ([#1395](https://github.com/rudderlabs/rudder-config-schema/issues/1395)) ([d1f5def](https://github.com/rudderlabs/rudder-config-schema/commit/d1f5def035dab25e01e4c0921d6808d1029e1822))
* added GCM support for Heap.io destination ([#1383](https://github.com/rudderlabs/rudder-config-schema/issues/1383)) ([48f7d15](https://github.com/rudderlabs/rudder-config-schema/commit/48f7d154032276d2b125d9e8cfcf66e840e929da))
* added GCM support for Impact destination ([#1391](https://github.com/rudderlabs/rudder-config-schema/issues/1391)) ([1bf0346](https://github.com/rudderlabs/rudder-config-schema/commit/1bf0346e6459b3fc94ebadf0118a2fd9b7770e76))
* added GCM support for Matomo destination ([#1384](https://github.com/rudderlabs/rudder-config-schema/issues/1384)) ([03f02b8](https://github.com/rudderlabs/rudder-config-schema/commit/03f02b8fa4bab06947aa5ebda48d5c68be5fe63a))
* added GCM support for Quora Pixel destination ([#1399](https://github.com/rudderlabs/rudder-config-schema/issues/1399)) ([60f86d9](https://github.com/rudderlabs/rudder-config-schema/commit/60f86d98065403ba508d3bfd54bed5554bf0ba66))
* added GCM support for Reddit Pixel destination ([#1398](https://github.com/rudderlabs/rudder-config-schema/issues/1398)) ([a02d3c5](https://github.com/rudderlabs/rudder-config-schema/commit/a02d3c5415d4efadd20b9d84cb2e7510c4c08077))
* added GCM support for Variance destination ([#1396](https://github.com/rudderlabs/rudder-config-schema/issues/1396)) ([adaabcc](https://github.com/rudderlabs/rudder-config-schema/commit/adaabcc73f90b56c00c0c63df49b2c6fdef16aeb))
* added GCM support for Vero ([#1385](https://github.com/rudderlabs/rudder-config-schema/issues/1385)) ([ac823a6](https://github.com/rudderlabs/rudder-config-schema/commit/ac823a6c2ef798504477866e3f6bab6cbe0c3eea))
* added GCM support for Webhook destination ([#1394](https://github.com/rudderlabs/rudder-config-schema/issues/1394)) ([497fffc](https://github.com/rudderlabs/rudder-config-schema/commit/497fffcfa42ef0d036b6b4f455e5347f42bc8950))
* adding app secret for facebook custom audience ([#1387](https://github.com/rudderlabs/rudder-config-schema/issues/1387)) ([56af844](https://github.com/rudderlabs/rudder-config-schema/commit/56af8449928bd4c0ad8c4ec24900730d595cae0b))
* deprecate mixpanel apiSecret ([#1372](https://github.com/rudderlabs/rudder-config-schema/issues/1372)) ([1b95cc8](https://github.com/rudderlabs/rudder-config-schema/commit/1b95cc8d648b3a417b906b9fd3bd0f52d560b12a))
* google ads toggle for enhanced conversion fields ([#1373](https://github.com/rudderlabs/rudder-config-schema/issues/1373)) ([be642d5](https://github.com/rudderlabs/rudder-config-schema/commit/be642d5f4a0bdd6c12627d083787fe55e4fa8118))
* onboard adjust source ([#1388](https://github.com/rudderlabs/rudder-config-schema/issues/1388)) ([3baf6c2](https://github.com/rudderlabs/rudder-config-schema/commit/3baf6c26ce0afec099791f3a20c27ae992a84786))
* onboard bingads enhanced conversions in device mode ([#1374](https://github.com/rudderlabs/rudder-config-schema/issues/1374)) ([33bb222](https://github.com/rudderlabs/rudder-config-schema/commit/33bb2220a62214ccfdad38339e6794166359c66a))
* onboard koddi destination ([66af4d4](https://github.com/rudderlabs/rudder-config-schema/commit/66af4d42857a5c545cf2838afa8c9f5b6acc2d3b))
* onboard new destination bing_ads_offline_conversions ([#1318](https://github.com/rudderlabs/rudder-config-schema/issues/1318)) ([08ef94e](https://github.com/rudderlabs/rudder-config-schema/commit/08ef94e431cb8da0ff26b0c4c76af749264dc170))
* onboard slack source ([#1338](https://github.com/rudderlabs/rudder-config-schema/issues/1338)) ([63f23cb](https://github.com/rudderlabs/rudder-config-schema/commit/63f23cb1ba13235f15af12f67cfef026e6e5c59a))
* update ui callout and regex for sftp ([#1401](https://github.com/rudderlabs/rudder-config-schema/issues/1401)) ([f09411a](https://github.com/rudderlabs/rudder-config-schema/commit/f09411a366da4b2c66a6fadd7eb175932807d47c))


### Bug Fixes

* emarsys UI title edit ([#1379](https://github.com/rudderlabs/rudder-config-schema/issues/1379)) ([d682083](https://github.com/rudderlabs/rudder-config-schema/commit/d6820835c62427ae469bce1716664b400b4196d4))
* fixed schema validation issue ([c7fdb1c](https://github.com/rudderlabs/rudder-config-schema/commit/c7fdb1c1272e0ec3552c2d88186b6f5b2b5c0963))
* formatting error ([c8d27b1](https://github.com/rudderlabs/rudder-config-schema/commit/c8d27b1d5100764fa11343ecd963ec129a7f7d09))
* resolving comments ([3f4a061](https://github.com/rudderlabs/rudder-config-schema/commit/3f4a061430246efab433640b9f8d9448bc90c528))
* update reddit_pixel with new event name and add test cases ([#1386](https://github.com/rudderlabs/rudder-config-schema/issues/1386)) ([e995a60](https://github.com/rudderlabs/rudder-config-schema/commit/e995a602f7ae1f36e43e1322ef5b312707f6eabe))

## [1.74.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.73.0...v1.74.0) (2024-05-13)


### Features

* **criteo:** add support of sha256 hashing method for email field ([#1301](https://github.com/rudderlabs/rudder-config-schema/issues/1301))
* improve schema generator ([#1207](https://github.com/rudderlabs/rudder-config-schema/issues/1207))
* onboard emersys destination ([#1335](https://github.com/rudderlabs/rudder-config-schema/issues/1335)) 
* onboard new destination sftp ([#1321](https://github.com/rudderlabs/rudder-integrations-config/pull/1321))

### Bug Fixes

* adding group call to emarsys ([#1349](https://github.com/rudderlabs/rudder-config-schema/issues/1349))
* remove useNativeSdk from snowflake ([#1359](https://github.com/rudderlabs/rudder-config-schema/issues/1359))
* add unity and web as supported source type on singular ([#1370](https://github.com/rudderlabs/rudder-integrations-config/pull/1370))

## [1.73.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.72.0...v1.73.0) (2024-05-08)


### Features

* add json module support in Redis ([#1353](https://github.com/rudderlabs/rudder-config-schema/issues/1353)) ([07ae1c4](https://github.com/rudderlabs/rudder-config-schema/commit/07ae1c48b7074d187b25a14c7863cdb5b4aa9922))

## [1.72.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.71.2...v1.72.0) (2024-04-29)


### Features

* add autoConfig support in FBPixel via toggle ([#1337](https://github.com/rudderlabs/rudder-config-schema/issues/1337)) ([8acbb91](https://github.com/rudderlabs/rudder-config-schema/commit/8acbb91df784cb6f81264b7fb86cf001533da474))
* add gcm support for active campaign,adj,adobe,adroll,af ([#1314](https://github.com/rudderlabs/rudder-config-schema/issues/1314)) ([a529b03](https://github.com/rudderlabs/rudder-config-schema/commit/a529b03c759861c6dfd5010619828b08973cc7c6))
* added custom domain input field during ga4 setup ([e4ec3b5](https://github.com/rudderlabs/rudder-config-schema/commit/e4ec3b5c98beb5b8b2f121565f401e8796b8df1f))
* supporting add to cart for criteo ([#1324](https://github.com/rudderlabs/rudder-config-schema/issues/1324)) ([1c74915](https://github.com/rudderlabs/rudder-config-schema/commit/1c749153fc4105a1a0da0f17ff7d07e26678c3d6))
* transaction level custom property support AWIN ([#1342](https://github.com/rudderlabs/rudder-config-schema/issues/1342)) ([2ff1586](https://github.com/rudderlabs/rudder-config-schema/commit/2ff158638e7996983d1a72c85751e12f98322350))


### Bug Fixes

* replace schema ref with actual schema ([#1336](https://github.com/rudderlabs/rudder-config-schema/issues/1336)) ([4059fd5](https://github.com/rudderlabs/rudder-config-schema/commit/4059fd5a7ee83c2e09ff63d5deaac4a057c1d9d7))

### [1.71.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.71.1...v1.71.2) (2024-04-24)


### Bug Fixes

* iterable schema ([#1332](https://github.com/rudderlabs/rudder-config-schema/issues/1332)) ([73060ab](https://github.com/rudderlabs/rudder-config-schema/commit/73060ab151274fadd7701ccfd30f1af9d93cc5b3))

### [1.71.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.71.0...v1.71.1) (2024-04-22)


### Bug Fixes

* onboard yandex metrica offline events ([#1326](https://github.com/rudderlabs/rudder-config-schema/issues/1326)) ([090ea76](https://github.com/rudderlabs/rudder-config-schema/commit/090ea76402480f1df747d5696fe4277341f6dcd6))

## [1.71.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.70.1...v1.71.0) (2024-04-15)


### Features

* add connectionMode for all sourceTypes in dest def for all destinations ([#1271](https://github.com/rudderlabs/rudder-config-schema/issues/1271)) ([d2420e3](https://github.com/rudderlabs/rudder-config-schema/commit/d2420e354873fdce8476d7792e9c84c5a2c0934e))
* make regex mandatory for required textInputs ([#1289](https://github.com/rudderlabs/rudder-config-schema/issues/1289)) ([ce6eaa1](https://github.com/rudderlabs/rudder-config-schema/commit/ce6eaa182b34be31871aabd1f040d1318ec0b343))

### [1.70.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.70.0...v1.70.1) (2024-04-08)


### Bug Fixes

* revert fb marketing connector ([242e7c1](https://github.com/rudderlabs/rudder-config-schema/commit/242e7c161904917d8685452ef72959b78ed37e4f))

## [1.70.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.69.0...v1.70.0) (2024-04-05)


### Features

* extend gcm support for additional destinations ([#1307](https://github.com/rudderlabs/rudder-config-schema/issues/1307)) ([d819a43](https://github.com/rudderlabs/rudder-config-schema/commit/d819a43b2287c33cb30fd26a90da9abb2e6c5ac0))

## [1.69.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.68.1...v1.69.0) (2024-04-02)


### Features

* onboard new destination bloomreach ([#1273](https://github.com/rudderlabs/rudder-config-schema/issues/1273)) ([09e8e8f](https://github.com/rudderlabs/rudder-config-schema/commit/09e8e8f55ccf6d17ad6e929a82caaaa9677f4f7f))
* onboarding linkedin conversion api ([#1274](https://github.com/rudderlabs/rudder-config-schema/issues/1274)) ([0fc0081](https://github.com/rudderlabs/rudder-config-schema/commit/0fc0081f512b2aece54ab4fbba82328f89911625))


### Bug Fixes

* ninetailed: modify page support ([#1293](https://github.com/rudderlabs/rudder-config-schema/issues/1293)) ([f0b1ca2](https://github.com/rudderlabs/rudder-config-schema/commit/f0b1ca256cfd7a28455ae88680b38147d1837c2f))
* snap pixel: typo ([#1295](https://github.com/rudderlabs/rudder-config-schema/issues/1295)) ([c391320](https://github.com/rudderlabs/rudder-config-schema/commit/c391320a903b96ad793cb2ea248fd0d64128aa54))
* snapchat conversion: add event level_complete ([#1299](https://github.com/rudderlabs/rudder-config-schema/issues/1299)) ([e82967f](https://github.com/rudderlabs/rudder-config-schema/commit/e82967f16967c441fb177ee35644f3af7eac6557))
* support mapping for all standard events for snappixel ([#1290](https://github.com/rudderlabs/rudder-config-schema/issues/1290)) ([03516eb](https://github.com/rudderlabs/rudder-config-schema/commit/03516eb762e0ca5fe345d01cdfe45bca1161b8d0))

### [1.68.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.68.0...v1.68.1) (2024-03-21)

## [1.68.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.67.1...v1.68.0) (2024-03-18)


### Features

* custom environment slug ([#1275](https://github.com/rudderlabs/rudder-config-schema/issues/1275)) ([a856eef](https://github.com/rudderlabs/rudder-config-schema/commit/a856eef62d79dbf61fad3b9d84eb31d33f62b5ea))
* onboard destination movable ink ([#1252](https://github.com/rudderlabs/rudder-config-schema/issues/1252)) ([c4bdb5e](https://github.com/rudderlabs/rudder-config-schema/commit/c4bdb5ee623765c7c18802628366ff02f2196782))
* onboard new destination koala ([#1258](https://github.com/rudderlabs/rudder-config-schema/issues/1258)) ([37b7150](https://github.com/rudderlabs/rudder-config-schema/commit/37b7150736fe803b3c837f01a57a80ad53cbfede))
* reviewed destinations for secret keys and updated configs accordingly ([#1268](https://github.com/rudderlabs/rudder-config-schema/issues/1268)) ([7289e5c](https://github.com/rudderlabs/rudder-config-schema/commit/7289e5c07e849f40ecc0700db733b48c9afc9364))


### Bug Fixes

* secret keys for destinations ([#1224](https://github.com/rudderlabs/rudder-config-schema/issues/1224)) ([6d1be08](https://github.com/rudderlabs/rudder-config-schema/commit/6d1be08238de2fa00e16d4bf4717ebd611e12341))
* slack notifications ([#1260](https://github.com/rudderlabs/rudder-config-schema/issues/1260)) ([9800571](https://github.com/rudderlabs/rudder-config-schema/commit/9800571dcd81eab128dc7a3345a6dcb6645ed079))

### [1.67.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.67.0...v1.67.1) (2024-03-08)


### Bug Fixes

* move assosiation to required field hs for retl connection ([#1262](https://github.com/rudderlabs/rudder-config-schema/issues/1262)) ([050a04a](https://github.com/rudderlabs/rudder-config-schema/commit/050a04acafe5b586cd2e58acca656a2359fd730d))

## [1.67.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.66.1...v1.67.0) (2024-03-04)


### Features

* add mapping for event-event definition key in sfmc ([#1227](https://github.com/rudderlabs/rudder-config-schema/issues/1227)) ([635f5cc](https://github.com/rudderlabs/rudder-config-schema/commit/635f5cc7ff14528306b7f28de0e1555a6301bb33))
* add support of custom page/screen event name in mixpanel ([#1228](https://github.com/rudderlabs/rudder-config-schema/issues/1228)) ([0db6823](https://github.com/rudderlabs/rudder-config-schema/commit/0db6823ce429900e22b310945c088d6a165feea5))
* add v2 toggle for google ads for ecom spec support ([#1204](https://github.com/rudderlabs/rudder-config-schema/issues/1204)) ([af30138](https://github.com/rudderlabs/rudder-config-schema/commit/af30138e626664eb2899c0e2a050674220f3e608))
* deprecate cdkV1 destination and onboard to cdkV2 ([#1244](https://github.com/rudderlabs/rudder-config-schema/issues/1244)) ([ef6bebf](https://github.com/rudderlabs/rudder-config-schema/commit/ef6bebf3511c0aef39fdbe0b5660a61d984b3cf2))
* garl consent mode ([#1246](https://github.com/rudderlabs/rudder-config-schema/issues/1246)) ([7da2f81](https://github.com/rudderlabs/rudder-config-schema/commit/7da2f81c6d75a25e1ed9e51f72d3cc3429ec4384))
* onboard new destination ninetailed ([#1211](https://github.com/rudderlabs/rudder-config-schema/issues/1211)) ([ef2045f](https://github.com/rudderlabs/rudder-config-schema/commit/ef2045fca0150640c39683cfe248205d422fe7cb))
* remove categoryToContent mapping field for fb_pixel and fb_conversions ([#1248](https://github.com/rudderlabs/rudder-config-schema/issues/1248)) ([1cd665c](https://github.com/rudderlabs/rudder-config-schema/commit/1cd665cdae3a8bd7f292cdc18a824a1856c0f089))


### Bug Fixes

* gcm config for missed source types ([#1245](https://github.com/rudderlabs/rudder-config-schema/issues/1245)) ([1812a8c](https://github.com/rudderlabs/rudder-config-schema/commit/1812a8c7dae3b77290bba4c7af178bfa4fe9e2ed))
* make accessToken required only for cloud mode ([#1233](https://github.com/rudderlabs/rudder-config-schema/issues/1233)) ([32e1d10](https://github.com/rudderlabs/rudder-config-schema/commit/32e1d10d059b9409f31c3d6c209a3c944b512465))

### [1.66.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.66.0...v1.66.1) (2024-03-04)


### Bug Fixes

* amplitude fix for user operations ([#1249](https://github.com/rudderlabs/rudder-config-schema/issues/1249)) ([1581331](https://github.com/rudderlabs/rudder-config-schema/commit/1581331260b80fb93abf539b769ffdebe3312c84))

## [1.66.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.65.0...v1.66.0) (2024-02-27)


### Features

* add event mapping support for branch destination ([#1238](https://github.com/rudderlabs/rudder-config-schema/issues/1238)) ([61e24c7](https://github.com/rudderlabs/rudder-config-schema/commit/61e24c78ff36b678f5fb1610e776885aebb39dbb))
* added device mode support for flutter source for kochava destination ([bd8315a](https://github.com/rudderlabs/rudder-config-schema/commit/bd8315a0aa90d508fdc19cff0686b46a7b074222))

## [1.65.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.64.2...v1.65.0) (2024-02-20)


### Features

* add connectionMode for all sourceTypes in dest def for selected destinations ([#1197](https://github.com/rudderlabs/rudder-config-schema/issues/1197)) ([dde686c](https://github.com/rudderlabs/rudder-config-schema/commit/dde686cc72e0ac7423487d566e8f9715cc43d24f))
* add GCM to FB Pixel, GA, GMT, HobSpot, Redis, S3, Slack, VWO ([#1190](https://github.com/rudderlabs/rudder-config-schema/issues/1190)) ([f40d5cd](https://github.com/rudderlabs/rudder-config-schema/commit/f40d5cda403e39e149f132dc1ffc2d1efa50a186))
* enabled sql model support for mysql ([#1222](https://github.com/rudderlabs/rudder-config-schema/issues/1222)) ([09bbe2a](https://github.com/rudderlabs/rudder-config-schema/commit/09bbe2a5d1f81c26dec71582fbb7069550e7c7af))
* improve schema generator output ([#1191](https://github.com/rudderlabs/rudder-config-schema/issues/1191)) ([04e05b8](https://github.com/rudderlabs/rudder-config-schema/commit/04e05b89a7333291792fbb6e111388b5ff8b985f))
* onboard new destination commandbar ([#1196](https://github.com/rudderlabs/rudder-config-schema/issues/1196)) ([daf9fa8](https://github.com/rudderlabs/rudder-config-schema/commit/daf9fa8256eed280bad04c0c109de3787e6262e0))
* onboard trade desk real time conversions ([#1213](https://github.com/rudderlabs/rudder-config-schema/issues/1213)) ([0d9b8d7](https://github.com/rudderlabs/rudder-config-schema/commit/0d9b8d7ee45b6ba5c914aaca6c2c11474a7575e9))
* onboarding bluecore integration ([#1182](https://github.com/rudderlabs/rudder-config-schema/issues/1182)) ([6d5e40f](https://github.com/rudderlabs/rudder-config-schema/commit/6d5e40fdb812aa4c46ea13cbae5f7eb696d0cc0c))
* tiktok_offline_events added support for  all Standard  events ([#1216](https://github.com/rudderlabs/rudder-config-schema/issues/1216)) ([61d36fa](https://github.com/rudderlabs/rudder-config-schema/commit/61d36fa5db882f00d97dd9dc88b2f26a7d49a87a))


### Bug Fixes

* add support of placing properties at root in af ([#1203](https://github.com/rudderlabs/rudder-config-schema/issues/1203)) ([1859354](https://github.com/rudderlabs/rudder-config-schema/commit/185935467899222b8766c63c63b934d70410cc9a))
* comscore schema ([#1217](https://github.com/rudderlabs/rudder-config-schema/issues/1217)) ([7faa64a](https://github.com/rudderlabs/rudder-config-schema/commit/7faa64acfe2fca20b75789f31b541dd33e7fde8c))

### [1.64.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.64.1...v1.64.2) (2024-02-14)

### [1.64.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.64.0...v1.64.1) (2024-02-13)


### Bug Fixes

* made hidden flase for trino source ([#1208](https://github.com/rudderlabs/rudder-config-schema/issues/1208)) ([977516e](https://github.com/rudderlabs/rudder-config-schema/commit/977516e568284b88da8b06201b736c98f345777b))

## [1.64.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.63.2...v1.64.0) (2024-02-05)


### Features

* add generic consent management fields in initially onboarded destinations config ([#1058](https://github.com/rudderlabs/rudder-config-schema/issues/1058)) ([6f80bc9](https://github.com/rudderlabs/rudder-config-schema/commit/6f80bc95a28886fc69d4b9036c227494225dff3a))
* add trino doc links ([#1181](https://github.com/rudderlabs/rudder-config-schema/issues/1181)) ([ebb47d9](https://github.com/rudderlabs/rudder-config-schema/commit/ebb47d90393df2680663bd93cc4b06e123ebc095))
* **INT-177:** move intercom to new ui ([#1065](https://github.com/rudderlabs/rudder-config-schema/issues/1065)) ([ae97579](https://github.com/rudderlabs/rudder-config-schema/commit/ae9757999030e2d1fbba990969a4e1bcf608ffb2))
* onboard new destination ([#1171](https://github.com/rudderlabs/rudder-config-schema/issues/1171)) ([bd4001e](https://github.com/rudderlabs/rudder-config-schema/commit/bd4001e1ef153866bc17ec77fab5b71040cd9f75))
* trade desk real time conversions ([#1155](https://github.com/rudderlabs/rudder-config-schema/issues/1155)) ([2bfdb1d](https://github.com/rudderlabs/rudder-config-schema/commit/2bfdb1d3650a0d931996d48b5b4f4e689ccd5224))


### Bug Fixes

* **braze:** add filtering of appKey and restApiKey ([#1138](https://github.com/rudderlabs/rudder-config-schema/issues/1138)) ([fcc0bc4](https://github.com/rudderlabs/rudder-config-schema/commit/fcc0bc421f741ffebe94c26d86d9382a98e8b489))
* supported message type for mobile integrations ([#1169](https://github.com/rudderlabs/rudder-config-schema/issues/1169)) ([89b2ad8](https://github.com/rudderlabs/rudder-config-schema/commit/89b2ad81e451b3aa89fc03b3d1dfc0db9124a839))

### [1.63.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.63.1...v1.63.2) (2024-02-05)

### [1.63.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.63.0...v1.63.1) (2024-01-29)

## [1.63.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.62.1...v1.63.0) (2024-01-22)


### Features

* adding proxy server url in amplitude device mode ([#1163](https://github.com/rudderlabs/rudder-config-schema/issues/1163)) ([38d47b5](https://github.com/rudderlabs/rudder-config-schema/commit/38d47b57f9da248adcb0594387f7f1eefb841d3c))
* onboard customerio to new UI ([#1118](https://github.com/rudderlabs/rudder-config-schema/issues/1118)) ([914bde6](https://github.com/rudderlabs/rudder-config-schema/commit/914bde6b62067ba1097c7734fb212963f7d4aaf6))
* onboard new destination spotify pixel ([#1139](https://github.com/rudderlabs/rudder-config-schema/issues/1139)) ([d338d02](https://github.com/rudderlabs/rudder-config-schema/commit/d338d02f220395737352faa45473fced803512a8))
* tiktok_ads: support new event version 2.0 ([7bd2848](https://github.com/rudderlabs/rudder-config-schema/commit/7bd2848349092f89f0f5d149cc3051c3347cbb19))


### Bug Fixes

* update stripe image to fix subscription sync [ETL-239] ([#1151](https://github.com/rudderlabs/rudder-config-schema/issues/1151)) ([6bb6e29](https://github.com/rudderlabs/rudder-config-schema/commit/6bb6e29318b6c526987dd2488d28a477fab205e8))

### [1.62.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.62.0...v1.62.1) (2024-01-16)


### Bug Fixes

* update stripe image to fix subscription sync [ETL-239] ([#1151](https://github.com/rudderlabs/rudder-config-schema/issues/1151)) ([ec443f7](https://github.com/rudderlabs/rudder-config-schema/commit/ec443f7db5f6f22a8bea2cf9a042dfeb750bcec5))

## [1.62.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.61.0...v1.62.0) (2024-01-08)


### Features

* deprecate category name for onetrust consent management ([#1125](https://github.com/rudderlabs/rudder-config-schema/issues/1125)) ([9a4b830](https://github.com/rudderlabs/rudder-config-schema/commit/9a4b830fe3eb43839831c54f1fbdbc783efecedb))
* disable clickhouse warehous source ([#1130](https://github.com/rudderlabs/rudder-config-schema/issues/1130)) ([bd0e35c](https://github.com/rudderlabs/rudder-config-schema/commit/bd0e35cf5aacec46f3b95dbdb4605d49e21c1a08))
* **INT-780:** move intercom to routerTransform ([#1143](https://github.com/rudderlabs/rudder-config-schema/issues/1143)) ([9e662ed](https://github.com/rudderlabs/rudder-config-schema/commit/9e662ed525a5253883b958c198e45a542c79234d))
* move Kafka destination to new UI form-builder ([#1090](https://github.com/rudderlabs/rudder-config-schema/issues/1090)) ([9ef698a](https://github.com/rudderlabs/rudder-config-schema/commit/9ef698a9447f16c15c9abc5e7c644e52ed986886))
* move statsig to new UI form builder ([#1108](https://github.com/rudderlabs/rudder-config-schema/issues/1108)) ([e909562](https://github.com/rudderlabs/rudder-config-schema/commit/e909562c6a195be8af89053f79ddd3a554b32cc5))
* onboard new destination the trade desk ([#1116](https://github.com/rudderlabs/rudder-config-schema/issues/1116)) ([a1b1e97](https://github.com/rudderlabs/rudder-config-schema/commit/a1b1e975488bf3276eae118b092457e758f25289))
* onboard reddit cloud mode destination ([#1080](https://github.com/rudderlabs/rudder-config-schema/issues/1080)) ([a3abe96](https://github.com/rudderlabs/rudder-config-schema/commit/a3abe9622fd32b0c13c834b9b9cdfc06a48b06be))
* re-add removed supportedConnectionModes for eloqua and launchdarkly audience ([#1112](https://github.com/rudderlabs/rudder-config-schema/issues/1112)) ([89294dd](https://github.com/rudderlabs/rudder-config-schema/commit/89294dd3706b0de5f1dac9490351a71777eaf298))
* **reddit:** add support for hashData field ([#1107](https://github.com/rudderlabs/rudder-config-schema/issues/1107)) ([d875c96](https://github.com/rudderlabs/rudder-config-schema/commit/d875c9619c0150ab678f4730a7f408ab02194639))
* **sprig:** cloud mode ([#1089](https://github.com/rudderlabs/rudder-config-schema/issues/1089)) ([c3c06b0](https://github.com/rudderlabs/rudder-config-schema/commit/c3c06b00415b20d9ed79f0d979f6eac7e4ce837e))
* tiktok_ads: add support for custom events ([#1109](https://github.com/rudderlabs/rudder-config-schema/issues/1109)) ([a7cdf3d](https://github.com/rudderlabs/rudder-config-schema/commit/a7cdf3dae4a06c2a3f3488358cee482bd88ebe1b))


### Bug Fixes

* add check for requirement of hybridModeCloudEventsFilter property ([#1115](https://github.com/rudderlabs/rudder-config-schema/issues/1115)) ([eaa58a3](https://github.com/rudderlabs/rudder-config-schema/commit/eaa58a3861544bb96984814088379ec5c3c01204))
* blank aud flow in criteo ([#1144](https://github.com/rudderlabs/rudder-config-schema/issues/1144)) ([2f118da](https://github.com/rudderlabs/rudder-config-schema/commit/2f118da1f5542198416feb58a35c80c5357aab25))
* destination definition files and add schema ([#1092](https://github.com/rudderlabs/rudder-config-schema/issues/1092)) ([e205d16](https://github.com/rudderlabs/rudder-config-schema/commit/e205d16eb12db2d7921b49c09c9d450e4483b15e))
* **ortto:** updated default for orttoPersonAttributes.type to "text" from ["text"] ([#1137](https://github.com/rudderlabs/rudder-config-schema/issues/1137)) ([4fc2062](https://github.com/rudderlabs/rudder-config-schema/commit/4fc2062b965e0d591e64a845855b29496ef98e43))
* **PRO-1448:** update wht library definititons to reflect updated repository names [PRO- ([#1124](https://github.com/rudderlabs/rudder-config-schema/issues/1124)) ([de8928f](https://github.com/rudderlabs/rudder-config-schema/commit/de8928f7f3d22f95276f32bbb06e21743c2ba722))
* **sprig:** schema issues ([#1141](https://github.com/rudderlabs/rudder-config-schema/issues/1141)) ([fffe907](https://github.com/rudderlabs/rudder-config-schema/commit/fffe907c541892d1f8e5b59fe9027d3c7248b461))

## [1.61.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.60.2...v1.61.0) (2023-12-12)


### Features

* onboard reddit cloud mode destination ([#1080](https://github.com/rudderlabs/rudder-config-schema/issues/1080)) ([a3abe96](https://github.com/rudderlabs/rudder-config-schema/commit/a3abe9622fd32b0c13c834b9b9cdfc06a48b06be))
* re-add removed supportedConnectionModes for eloqua and launchdarkly audience ([#1112](https://github.com/rudderlabs/rudder-config-schema/issues/1112)) ([89294dd](https://github.com/rudderlabs/rudder-config-schema/commit/89294dd3706b0de5f1dac9490351a71777eaf298))
* **reddit:** add support for hashData field ([#1107](https://github.com/rudderlabs/rudder-config-schema/issues/1107)) ([d875c96](https://github.com/rudderlabs/rudder-config-schema/commit/d875c9619c0150ab678f4730a7f408ab02194639))
* **sprig:** cloud mode ([#1089](https://github.com/rudderlabs/rudder-config-schema/issues/1089)) ([c3c06b0](https://github.com/rudderlabs/rudder-config-schema/commit/c3c06b00415b20d9ed79f0d979f6eac7e4ce837e))
* tiktok_ads: add support for custom events ([#1109](https://github.com/rudderlabs/rudder-config-schema/issues/1109)) ([a7cdf3d](https://github.com/rudderlabs/rudder-config-schema/commit/a7cdf3dae4a06c2a3f3488358cee482bd88ebe1b))


### Bug Fixes

* destination definition files and add schema ([#1092](https://github.com/rudderlabs/rudder-config-schema/issues/1092)) ([e205d16](https://github.com/rudderlabs/rudder-config-schema/commit/e205d16eb12db2d7921b49c09c9d450e4483b15e))

### [1.60.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.60.1...v1.60.2) (2023-12-07)


### Bug Fixes

* remove supportedMessageTypes for azure_event_hub ([65ca229](https://github.com/rudderlabs/rudder-config-schema/commit/65ca22993ec8fe58153336066a02f002c56d4b27))
* remove supportedMessageTypes for variance ([c5942b1](https://github.com/rudderlabs/rudder-config-schema/commit/c5942b1c309656a797a026080b712341cca8b549))

### [1.60.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.60.0...v1.60.1) (2023-12-07)


### Bug Fixes

* remove supportedMessageTypes for webhook ([4548721](https://github.com/rudderlabs/rudder-config-schema/commit/4548721c07daab8952366aea4ef1d5deae0243aa))

## [1.60.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.59.1...v1.60.0) (2023-12-04)


### Features

* add supported connectionModes and updated supportedMessageTypes to destination definitions ([#801](https://github.com/rudderlabs/rudder-config-schema/issues/801)) ([09f13fe](https://github.com/rudderlabs/rudder-config-schema/commit/09f13fe83868af7d54e33f137496980261415e55))
* adding set_once feature for mixpanel ([#1063](https://github.com/rudderlabs/rudder-config-schema/issues/1063)) ([065f8ce](https://github.com/rudderlabs/rudder-config-schema/commit/065f8ce9a16229e88408a7dddbd41b0caa8f07d8))
* **INT-305:** onboard gladly destination ([#1045](https://github.com/rudderlabs/rudder-config-schema/issues/1045)) ([6f3a37f](https://github.com/rudderlabs/rudder-config-schema/commit/6f3a37fd550acdba85cad9a120dff4d5d520c085))
* marketo: migrate to new UI layout ([#1081](https://github.com/rudderlabs/rudder-config-schema/issues/1081)) ([7126939](https://github.com/rudderlabs/rudder-config-schema/commit/71269390372abbf1d4c240b081bd37e619e51718))
* onboard destination gaec to new UI ([#983](https://github.com/rudderlabs/rudder-config-schema/issues/983)) ([5f0aea5](https://github.com/rudderlabs/rudder-config-schema/commit/5f0aea50a70d6aa629f29f872b49b2a279b4dfb2))


### Bug Fixes

* formatting issue ([#1094](https://github.com/rudderlabs/rudder-config-schema/issues/1094)) ([4df90af](https://github.com/rudderlabs/rudder-config-schema/commit/4df90afed75881bdec9d216a69944775e9958c27))
* **gladly:** added Beta flag for destination ([#1085](https://github.com/rudderlabs/rudder-config-schema/issues/1085)) ([1800d8d](https://github.com/rudderlabs/rudder-config-schema/commit/1800d8d71f222cbf2f7a62e1f0555a9b38f3fd63))
* **iterable:** schema validations ([#1088](https://github.com/rudderlabs/rudder-config-schema/issues/1088)) ([d7a91c8](https://github.com/rudderlabs/rudder-config-schema/commit/d7a91c854a96076e3b1306afa272bc03531c63f2))

### [1.59.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.59.0...v1.59.1) (2023-11-16)


### Bug Fixes

* spring default connection mode ([#1082](https://github.com/rudderlabs/rudder-config-schema/issues/1082)) ([acb0468](https://github.com/rudderlabs/rudder-config-schema/commit/acb0468d61d0c9da5ad7cde04635043dedc9576b))

## [1.59.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.58.1...v1.59.0) (2023-11-13)


### Features

* add Ketch for Mixpanel, CustomerIO & Snowflake ([#1054](https://github.com/rudderlabs/rudder-config-schema/issues/1054)) ([e1964fb](https://github.com/rudderlabs/rudder-config-schema/commit/e1964fbf74372761c076be00df9eedb285f036ed))
* added allowUserSuppliedJavascript for braze ([#1070](https://github.com/rudderlabs/rudder-config-schema/issues/1070)) ([6b10504](https://github.com/rudderlabs/rudder-config-schema/commit/6b105041274efbf5e02a8af64c6b212a4910afec))
* **analytics-js-integrations:** add in-app message in customerIo ([#1017](https://github.com/rudderlabs/rudder-config-schema/issues/1017)) ([7cf7385](https://github.com/rudderlabs/rudder-config-schema/commit/7cf7385d0e019a8844dd10d006f841adb4aae062))
* custom screen call amplitude ([#1069](https://github.com/rudderlabs/rudder-config-schema/issues/1069)) ([c78780e](https://github.com/rudderlabs/rudder-config-schema/commit/c78780e2be5b3603457ff6c4cd80e027f8a07e04))
* **INT-503:** hybrid mode braze ([#1030](https://github.com/rudderlabs/rudder-config-schema/issues/1030)) ([4bf4f48](https://github.com/rudderlabs/rudder-config-schema/commit/4bf4f48ae1a312b20aa9493d6c455d157c79b823))
* **INT-901:** onboard sprig destination ([#1052](https://github.com/rudderlabs/rudder-config-schema/issues/1052)) ([62f089d](https://github.com/rudderlabs/rudder-config-schema/commit/62f089d4741c4b7d7d398412affcd17b886fd35f))
* marketo: migrate to new UI layout ([#1044](https://github.com/rudderlabs/rudder-config-schema/issues/1044)) ([968310a](https://github.com/rudderlabs/rudder-config-schema/commit/968310a5f72e8480e2e38106b0be8e7b98e531d6))
* onboarding salesforce with oauth ([#998](https://github.com/rudderlabs/rudder-config-schema/issues/998)) ([f774dfd](https://github.com/rudderlabs/rudder-config-schema/commit/f774dfdc371e12bf8545fc17672fa8420667d4f5))


### Bug Fixes

* eventFiltering options key and schema ([#1064](https://github.com/rudderlabs/rudder-config-schema/issues/1064)) ([8e0cf6a](https://github.com/rudderlabs/rudder-config-schema/commit/8e0cf6a362b4dae4e3361a8a0789a34c35f0fa28))
* mp schema inconsistency ([#1068](https://github.com/rudderlabs/rudder-config-schema/issues/1068)) ([ee7cbed](https://github.com/rudderlabs/rudder-config-schema/commit/ee7cbed52b26927c95f9b5204c93b0b2e0a9106a))
* remove web from Singular supported source ([#1051](https://github.com/rudderlabs/rudder-config-schema/issues/1051)) ([dee78f5](https://github.com/rudderlabs/rudder-config-schema/commit/dee78f54873b00a5802fbc3e34a33e65558b8933))
* schema generator script for updating tagInput fiel schema ([#1066](https://github.com/rudderlabs/rudder-config-schema/issues/1066)) ([688aa0b](https://github.com/rudderlabs/rudder-config-schema/commit/688aa0b67f2c70da37915407bdc7fc6f18281ebb))


### [1.58.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.58.0...v1.58.1) (2023-11-09)


### Bug Fixes

* removed mobile from supportedSourceTypes ([81110d4](https://github.com/rudderlabs/rudder-config-schema/commit/81110d4174dc18f0b99f93e988b696627715c587))

## [1.58.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.57.2...v1.58.0) (2023-11-06)


### Features

* add new destination tiktok_audience ([#964](https://github.com/rudderlabs/rudder-config-schema/issues/964)) ([6c5ac5f](https://github.com/rudderlabs/rudder-config-schema/commit/6c5ac5fd08389232b9ab4b8dee61e6f9d1d82b4d))
* onboard one signal router transform ([#1046](https://github.com/rudderlabs/rudder-config-schema/issues/1046)) ([3478987](https://github.com/rudderlabs/rudder-config-schema/commit/3478987c8ee0ffa04d5d099f288a65b3aedbd247))
* onboard revenuecat source ([#1023](https://github.com/rudderlabs/rudder-config-schema/issues/1023)) ([011be8c](https://github.com/rudderlabs/rudder-config-schema/commit/011be8c787e80dc616caa5f2304cdef8bc3f9748))


### Bug Fixes

* broken URL for configuring warehouse destinations ([#1018](https://github.com/rudderlabs/rudder-config-schema/issues/1018)) ([f6344ce](https://github.com/rudderlabs/rudder-config-schema/commit/f6344cefa4ef49feb5a15c484f6eb63e6e19d4a0))
* make domain url fully configurable from the UI for freshsales and freshmarketer ([#1025](https://github.com/rudderlabs/rudder-config-schema/issues/1025)) ([9e8f18a](https://github.com/rudderlabs/rudder-config-schema/commit/9e8f18a401bf7bf513d9753e02e50b41f6a2d2cb))
* marketo ui config to group custom activity mappings ([#1049](https://github.com/rudderlabs/rudder-config-schema/issues/1049)) ([b0d6a80](https://github.com/rudderlabs/rudder-config-schema/commit/b0d6a800dd93c18dddf302d6e0d0f49b6027a8c0))

### [1.57.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.57.1...v1.57.2) (2023-10-31)


### Bug Fixes

* add throttling cost parameters for group and identify for gainsightPX ([#1041](https://github.com/rudderlabs/rudder-config-schema/issues/1041)) ([717e274](https://github.com/rudderlabs/rudder-config-schema/commit/717e274908736e679aca4a22d182706fc0d04ec3))

### [1.57.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.57.0...v1.57.1) (2023-10-31)


### Bug Fixes

* **ortto:** add privateApiKey to secret fields ([#1036](https://github.com/rudderlabs/rudder-config-schema/issues/1036)) ([d2a9bb9](https://github.com/rudderlabs/rudder-config-schema/commit/d2a9bb9b205f606f0d5270f8657ac9b4b29673e4))
* rename launchdarky audience to launchdarkly segment destination ([#1037](https://github.com/rudderlabs/rudder-config-schema/issues/1037)) ([83c536f](https://github.com/rudderlabs/rudder-config-schema/commit/83c536f21952aae189548b1018d02a04f5c87bc5))

## [1.57.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.56.2...v1.57.0) (2023-10-30)


### Features

* deprecate GA and Facebook Offline Conversions destinations using options flag ([#1016](https://github.com/rudderlabs/rudder-config-schema/issues/1016)) ([b3a1567](https://github.com/rudderlabs/rudder-config-schema/commit/b3a1567f27a78d1088758f91ad8cfa786bd7e049))
* **facebook_pixel:** move facebook pixel to new UI from-builder ([#1004](https://github.com/rudderlabs/rudder-config-schema/issues/1004)) ([f6ff024](https://github.com/rudderlabs/rudder-config-schema/commit/f6ff024fcac22a88bb8b71b539b40b0bf19a6842))
* **fb:** move fb app events to new UI form-builder ([#1007](https://github.com/rudderlabs/rudder-config-schema/issues/1007)) ([7e8e3d1](https://github.com/rudderlabs/rudder-config-schema/commit/7e8e3d16da2cec375de144a99203358a377a31f5))
* matomo: support premise version ([#989](https://github.com/rudderlabs/rudder-config-schema/issues/989)) ([f2d149d](https://github.com/rudderlabs/rudder-config-schema/commit/f2d149d707f5cdc234009e5f512f073da8f9f99b))
* onboard facebook conversions destination ([#982](https://github.com/rudderlabs/rudder-config-schema/issues/982)) ([8c23561](https://github.com/rudderlabs/rudder-config-schema/commit/8c23561a90d6b9819af783ad1081103df775a613))
* onboard ortto destination ([#979](https://github.com/rudderlabs/rudder-config-schema/issues/979)) ([09ef62e](https://github.com/rudderlabs/rudder-config-schema/commit/09ef62eb09c6550f3d6a9428b77edca45e0b27d4))
* refactor supportedMessageTypes and supportedConnectionModes ([#1026](https://github.com/rudderlabs/rudder-config-schema/issues/1026)) ([a2b7438](https://github.com/rudderlabs/rudder-config-schema/commit/a2b74388fb7b349381df1a9b52ef9ba53e0bdcee))



### Bug Fixes

* change value of a config in ui ([#1003](https://github.com/rudderlabs/rudder-config-schema/issues/1003)) ([de2cc4e](https://github.com/rudderlabs/rudder-config-schema/commit/de2cc4e1e66c74de54aebe01267ebc3fc9714f28))

### [1.56.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.56.1...v1.56.2) (2023-10-28)


### Bug Fixes

* pinterest deduplicate UI issue ([#1020](https://github.com/rudderlabs/rudder-config-schema/issues/1020)) ([af1aa7e](https://github.com/rudderlabs/rudder-config-schema/commit/af1aa7e56606a411f02022ca7745191205fb4864))

### [1.56.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.56.0...v1.56.1) (2023-10-25)


### Bug Fixes

* criteo audience audienceId schema fix ([#1012](https://github.com/rudderlabs/rudder-config-schema/issues/1012)) ([53ed5a5](https://github.com/rudderlabs/rudder-config-schema/commit/53ed5a5abf2d14439f2ef6bfa9f88492494a0c95))

## [1.56.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.55.2...v1.56.0) (2023-10-25)


### Features

* add new comscore destination ([#1009](https://github.com/rudderlabs/rudder-config-schema/issues/1009)) ([1ee6186](https://github.com/rudderlabs/rudder-config-schema/commit/1ee6186879cd5771176dd7f51c72ff6eb0a3b9f9))

### [1.55.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.55.1...v1.55.2) (2023-10-19)

### [1.55.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.55.0...v1.55.1) (2023-10-16)


### Features

* onboard facebook conversions destination ([#987](https://github.com/rudderlabs/rudder-config-schema/issues/987)) ([ce5c893](https://github.com/rudderlabs/rudder-config-schema/commit/ce5c893712aeb6c67023a8c7d25ef965e21556ba))


### Bug Fixes

* add ortto source ([#966](https://github.com/rudderlabs/rudder-config-schema/issues/966)) ([595ffb0](https://github.com/rudderlabs/rudder-config-schema/commit/595ffb0642a5b399c33fcaeb8c35d3540077e2b8))
* improving pinterest UI ([#980](https://github.com/rudderlabs/rudder-config-schema/issues/980)) ([ebee306](https://github.com/rudderlabs/rudder-config-schema/commit/ebee30617f483c3dd2ac5b341c666f90a074a30c))

## [1.55.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.54.0...v1.55.0) (2023-10-11)


### Features

* ketch config added for ga4 ([#963](https://github.com/rudderlabs/rudder-config-schema/issues/963)) ([89faa0e](https://github.com/rudderlabs/rudder-config-schema/commit/89faa0e3e411a8b0fde99fa140d1a199cded6c4b))
* record event msl ([#968](https://github.com/rudderlabs/rudder-config-schema/issues/968)) ([7026ada](https://github.com/rudderlabs/rudder-config-schema/commit/7026ada8fad0c9a1909c6208c6f448a0b73a9c7d))
* support page call in snapchat conversion ([#969](https://github.com/rudderlabs/rudder-config-schema/issues/969)) ([b0ea3f3](https://github.com/rudderlabs/rudder-config-schema/commit/b0ea3f31ddbebea63c296609b6ce636938902847))


### Bug Fixes

* remove shopify source specific config for ga4 ([#967](https://github.com/rudderlabs/rudder-config-schema/issues/967)) ([3bd29ea](https://github.com/rudderlabs/rudder-config-schema/commit/3bd29eab9f3fad8f7b6779cbafb086f9824e14db))

## [1.54.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.53.1...v1.54.0) (2023-09-29)


### Features

* [REV-103] trino source enable mirror mode support ([#921](https://github.com/rudderlabs/rudder-config-schema/issues/921)) ([fdbebf1](https://github.com/rudderlabs/rudder-config-schema/commit/fdbebf18ecd82668dff9c2844362b827d4a11c7d))
* add visual mapper for snapchat ([#911](https://github.com/rudderlabs/rudder-config-schema/issues/911)) ([43641ce](https://github.com/rudderlabs/rudder-config-schema/commit/43641cec8bc1f166311365a855d7d148edc55149))
* amplitude sdk update ([#796](https://github.com/rudderlabs/rudder-config-schema/issues/796)) ([4e94260](https://github.com/rudderlabs/rudder-config-schema/commit/4e94260f4e071ff0c64dced856f363226b9f624e))
* **mixpanel:** add support of ignoreDnt ([#917](https://github.com/rudderlabs/rudder-config-schema/issues/917)) ([ef678bd](https://github.com/rudderlabs/rudder-config-schema/commit/ef678bdd8eaac5954c59d9fd408dc1914e77c428))
* **ga4:** support of filter PII user properties ([a196fca](https://github.com/rudderlabs/rudder-config-schema/commit/a196fca71a3b0dc37bc11573c90ba6cab8518fcc))
* **ga4:** support of sending user_properties as part of init call ([0b2ca93](https://github.com/rudderlabs/rudder-config-schema/commit/0b2ca937f6cad8cd7e3688126f1f82cb1f4c3885))


### [1.53.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.53.0...v1.53.1) (2023-09-28)


### Bug Fixes

* add "inputFieldType":"password" in databricks token ([f437a72](https://github.com/rudderlabs/rudder-config-schema/commit/f437a72a37a5dc02ced3e443cf8fac790a618d5e))

## [1.53.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.52.0...v1.53.0) (2023-09-26)


### Features

* enabling vdm label for google remarketting lists ([#939](https://github.com/rudderlabs/rudder-config-schema/issues/939)) ([8ab88fa](https://github.com/rudderlabs/rudder-config-schema/commit/8ab88fa764ce6030ce96f44ca7e5c6f182fb6c46))


### Bug Fixes

* move credentials to secret ([#938](https://github.com/rudderlabs/rudder-config-schema/issues/938)) ([e915d65](https://github.com/rudderlabs/rudder-config-schema/commit/e915d65b64afceb6fe7693d8a536bbad91f7c483))

## [1.52.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.51.3...v1.52.0) (2023-09-25)


### Features

* **intercom:** add configSchema rules for intercom ([#932](https://github.com/rudderlabs/rudder-config-schema/issues/932)) ([99c9ef8](https://github.com/rudderlabs/rudder-config-schema/commit/99c9ef8da39da644a16cfd5a98e2a88a8c07d384))


### Bug Fixes

* update configurations for gcf ([#934](https://github.com/rudderlabs/rudder-config-schema/issues/934)) ([d6e0c92](https://github.com/rudderlabs/rudder-config-schema/commit/d6e0c92dd4ee0242fecadf25924641704c0c99e5))

### [1.51.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.51.2...v1.51.3) (2023-09-22)

### [1.51.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.51.1...v1.51.2) (2023-09-22)

### [1.51.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.51.0...v1.51.1) (2023-09-21)


### Bug Fixes

* **iterable:** remove enum values for handleLinks and closeButtonPosition ([c6129c1](https://github.com/rudderlabs/rudder-config-schema/commit/c6129c14f4fd28de9f22a59d160382d59a1a620f))

## [1.51.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.50.0...v1.51.0) (2023-09-20)


### Features

* **appcues:** added proxyUrl support ([f870b4a](https://github.com/rudderlabs/rudder-config-schema/commit/f870b4aed86ba2dcc77fc58f95f8401e273eff92))
* **INT-339:** enable mirror mode for marketo static list ([#843](https://github.com/rudderlabs/rudder-config-schema/issues/843)) ([88841c2](https://github.com/rudderlabs/rudder-config-schema/commit/88841c2d4b9081f263ceace003499f7ee873cfe6))
* **INT-523:** update customerIo UI config to convert datacenter field t dropdown ([#880](https://github.com/rudderlabs/rudder-config-schema/issues/880)) ([c696c2c](https://github.com/rudderlabs/rudder-config-schema/commit/c696c2c1da6ae8450562565837cf11f60b9055ea))
* **iterable:** move to new ui ([54ac1fe](https://github.com/rudderlabs/rudder-config-schema/commit/54ac1fef3a868c491bcee9deff4b735e6d14edaa))
* onboard cloud mode support for fullstory on new UI ([#875](https://github.com/rudderlabs/rudder-config-schema/issues/875)) ([33c3d5f](https://github.com/rudderlabs/rudder-config-schema/commit/33c3d5f235cb3b26ed0b4acc5257bb1bd3f55559))
* onboard launchdarkly audience ([#877](https://github.com/rudderlabs/rudder-config-schema/issues/877)) ([a9deca0](https://github.com/rudderlabs/rudder-config-schema/commit/a9deca09e4df5a3517555e124cddb5ed5febd633))


### Bug Fixes

* fb ads account validation (ETL-114) ([#892](https://github.com/rudderlabs/rudder-config-schema/issues/892)) ([3366668](https://github.com/rudderlabs/rudder-config-schema/commit/33666685d667eec4ec72f5043c60e2249940cca0))
* **INT-568:** slack send event to event specific channel using webhooks ([#895](https://github.com/rudderlabs/rudder-config-schema/issues/895)) ([70a17f6](https://github.com/rudderlabs/rudder-config-schema/commit/70a17f663887377f4e4625091585396ec1521820))
* **iterable:** schema issues ([e902815](https://github.com/rudderlabs/rudder-config-schema/commit/e902815a7d665445b35394ff8be9f99e10efa1a0))

## [1.50.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.49.2...v1.50.0) (2023-09-19)


### Features

* **appcues:** proxyurl support ([5883d55](https://github.com/rudderlabs/rudder-config-schema/commit/5883d558b00104e044313d454dc5309813e13916))

### [1.49.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.49.1...v1.49.2) (2023-09-12)

### [1.49.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.49.0...v1.49.1) (2023-09-11)


### Bug Fixes

* fb ads account validation ([2e2715b](https://github.com/rudderlabs/rudder-config-schema/commit/2e2715bc453b3de472320a77145afba847aa179e))
* updates hubspot to 8.1.10 ([c0d3248](https://github.com/rudderlabs/rudder-config-schema/commit/c0d3248b3cfc6d8d596e8f7eb7d6abda2adc6aaf))
* updates mixpanel to 8.1.10 ([074844c](https://github.com/rudderlabs/rudder-config-schema/commit/074844cd7da72ccf348a11a2aa5dd50f62bf73f3))

## [1.49.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.48.0...v1.49.0) (2023-09-06)


### Features

* eloqua new integration onboarding  ([#893](https://github.com/rudderlabs/rudder-config-schema/issues/893)) ([0f849bd](https://github.com/rudderlabs/rudder-config-schema/commit/0f849bdbd80838714d18bac859986a1ada41cb83))

## [1.48.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.47.2...v1.48.0) (2023-09-04)


### Features

* active campaign new UI ([#805](https://github.com/rudderlabs/rudder-config-schema/issues/805)) ([624d535](https://github.com/rudderlabs/rudder-config-schema/commit/624d53589e53d9674511623c0ab5f678c09504ca))
* add eu instance support to kustomer destination ([#863](https://github.com/rudderlabs/rudder-config-schema/issues/863)) ([6c3a9df](https://github.com/rudderlabs/rudder-config-schema/commit/6c3a9df54e39a610b1e7ebf85edf51888f51b5d3))
* adding trino config to UI ([#853](https://github.com/rudderlabs/rudder-config-schema/issues/853)) ([c74ecf2](https://github.com/rudderlabs/rudder-config-schema/commit/c74ecf20f7889f43b1ed25013b440602ca267955))
* google ads black audeince feature ([#846](https://github.com/rudderlabs/rudder-config-schema/issues/846)) ([c294c50](https://github.com/rudderlabs/rudder-config-schema/commit/c294c50b09a924b534c5a9210e2d6621e1bc544d))
* onboard hubspot to new UI ([#770](https://github.com/rudderlabs/rudder-config-schema/issues/770)) ([d40041a](https://github.com/rudderlabs/rudder-config-schema/commit/d40041a0b30e1e38564feaa32b6c408d496959be))
* trino UI config - update ([#876](https://github.com/rudderlabs/rudder-config-schema/issues/876)) ([9c6d5b4](https://github.com/rudderlabs/rudder-config-schema/commit/9c6d5b4cecf1cec326a00d01457bb0a29d3a3d75))


### Bug Fixes

* ac script schema ([#882](https://github.com/rudderlabs/rudder-config-schema/issues/882)) ([3efb3c7](https://github.com/rudderlabs/rudder-config-schema/commit/3efb3c7d8475391b0e4bdccc926aa263ff88569f))

### [1.47.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.47.1...v1.47.2) (2023-09-01)


### Bug Fixes

* updates mixpanel to 8.1.7 ([c908562](https://github.com/rudderlabs/rudder-config-schema/commit/c9085621728be32983eea3b1623f5fb66babf241))

### [1.47.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.47.0...v1.47.1) (2023-08-29)

## [1.47.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.46.2...v1.47.0) (2023-08-28)


### Features

* **mixpanel:** add persistence name setting ([#865](https://github.com/rudderlabs/rudder-config-schema/issues/865)) ([5c0e99e](https://github.com/rudderlabs/rudder-config-schema/commit/5c0e99e72963c99dce522f8f8db915694448ef5c))

### [1.46.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.46.1...v1.46.2) (2023-08-23)


### Bug Fixes

* updates mixpanel to v8.1.5 ([d56d2a6](https://github.com/rudderlabs/rudder-config-schema/commit/d56d2a6b9368e935a7b160c8f3277a25699d749d))

### [1.46.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.46.0...v1.46.1) (2023-08-22)


### Bug Fixes

* reverts salesforce to 4.0.5 ([a2e284c](https://github.com/rudderlabs/rudder-config-schema/commit/a2e284c48a6037e29b2e4b680ef44a98279e929c))

## [1.46.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.45.2...v1.46.0) (2023-08-21)


### Features

* add flattenproperty field ([3a2b3e1](https://github.com/rudderlabs/rudder-config-schema/commit/3a2b3e191b657b7d2bb2629c6ac882f557c054e4))
* add support for test events for Pinterest ([#811](https://github.com/rudderlabs/rudder-config-schema/issues/811)) ([85132bb](https://github.com/rudderlabs/rudder-config-schema/commit/85132bb3328468837c85e4225a8a290bc8ed7d6a))
* enable blueshift for rETL ([#842](https://github.com/rudderlabs/rudder-config-schema/issues/842)) ([34e07a1](https://github.com/rudderlabs/rudder-config-schema/commit/34e07a189f7899c850d4ab14de14bb6b0bc1ac82))
* **INT-151:** moving clevertap to router ([#831](https://github.com/rudderlabs/rudder-config-schema/issues/831)) ([c8dbf49](https://github.com/rudderlabs/rudder-config-schema/commit/c8dbf4918872acf01abce141e14d107ae2f4b873))
* **INT-319:** update label to support v2 api token ([#829](https://github.com/rudderlabs/rudder-config-schema/issues/829)) ([b2ddb5d](https://github.com/rudderlabs/rudder-config-schema/commit/b2ddb5d9a7afd8ce87d8840b6f55801dfe49d49a))


### Bug Fixes

* add flattenProperty field ([3d7c9e7](https://github.com/rudderlabs/rudder-config-schema/commit/3d7c9e7525e4c7e107aeaf9e52dbc1739d92f2a8))
* re-add removed schema for consent ([421d7c9](https://github.com/rudderlabs/rudder-config-schema/commit/421d7c94d9533b85f4884b3da182da6e3865c403))
* updated with defaults for boolean fields in zendesk schema.json ([b7df821](https://github.com/rudderlabs/rudder-config-schema/commit/b7df821de6014bb4697620db1c0f19524780a080))
* update supportedSourceTypes ([b00ab34](https://github.com/rudderlabs/rudder-config-schema/commit/b00ab34899bfe84a5afb71a0a1054c59dd5ddfea))

### [1.45.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.45.1...v1.45.2) (2023-08-16)


### Bug Fixes

* catalog for databricks ([#840](https://github.com/rudderlabs/rudder-config-schema/issues/840)) ([316a0de](https://github.com/rudderlabs/rudder-config-schema/commit/316a0deffd1ddc1d63231874c35e98df8e248c27))
* enabling mirror mode for databricks rETL ([#837](https://github.com/rudderlabs/rudder-config-schema/issues/837)) ([7b93ebb](https://github.com/rudderlabs/rudder-config-schema/commit/7b93ebb29ae2a100dec0ab069a7ce925b932c456))
* releasing databricks to all customers ([#839](https://github.com/rudderlabs/rudder-config-schema/issues/839)) ([5020408](https://github.com/rudderlabs/rudder-config-schema/commit/5020408e8e3d2438236f38e1dee565e34196fec1))

### [1.45.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.45.0...v1.45.1) (2023-08-16)


### Bug Fixes

* **dcmfloodlight:** schema issue ([#833](https://github.com/rudderlabs/rudder-config-schema/issues/833)) ([9f8cede](https://github.com/rudderlabs/rudder-config-schema/commit/9f8cede260f4fd9619609a7fdc6e1500d20d6fc6))
* make bingAds aud visible and add message type to marketo bulk upload ([#832](https://github.com/rudderlabs/rudder-config-schema/issues/832)) ([e8b0435](https://github.com/rudderlabs/rudder-config-schema/commit/e8b0435aae6b71d59e977ce8e56762a5e3ae0e18))

## [1.45.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.44.2...v1.45.0) (2023-08-14)


### Features

* **zendesk:** add source name setting ([#825](https://github.com/rudderlabs/rudder-config-schema/issues/825)) ([51329cc](https://github.com/rudderlabs/rudder-config-schema/commit/51329ccdfcc97d3f0b0f99be76acb99ef4270b43))

### [1.44.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.44.1...v1.44.2) (2023-08-11)


### Bug Fixes

* updated optimizely_fullstack uiConfig to match the latest mapping component structure ([#821](https://github.com/rudderlabs/rudder-config-schema/issues/821)) ([7ceba92](https://github.com/rudderlabs/rudder-config-schema/commit/7ceba92661263dcc084d444e6e1d222a32344884))

### [1.44.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.44.0...v1.44.1) (2023-08-08)


### Bug Fixes

* remove validation for sendPageAsTrack & additionalPageInfo fields ([#816](https://github.com/rudderlabs/rudder-config-schema/issues/816)) ([ceac681](https://github.com/rudderlabs/rudder-config-schema/commit/ceac681f34dc74ea148cd67c702ae2e5cd0bfddc))

## [1.44.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.43.2...v1.44.0) (2023-08-07)


### Features

* create config generator script for os contribution ([#742](https://github.com/rudderlabs/rudder-config-schema/issues/742)) ([4d65441](https://github.com/rudderlabs/rudder-config-schema/commit/4d6544160dd14fdcb17806ba8f619d54e87a0fd0))
* customerio option to send page name ([#789](https://github.com/rudderlabs/rudder-config-schema/issues/789)) ([c68062b](https://github.com/rudderlabs/rudder-config-schema/commit/c68062b3e72594b9b878324a6ef749114adacc15))
* enhancement adding purchase event for track call ([#810](https://github.com/rudderlabs/rudder-config-schema/issues/810)) ([51b77b7](https://github.com/rudderlabs/rudder-config-schema/commit/51b77b79f196854acf3455b83c6a010ccf8aec5a))
* new source type shopify changes ([#729](https://github.com/rudderlabs/rudder-config-schema/issues/729)) ([c0475c3](https://github.com/rudderlabs/rudder-config-schema/commit/c0475c3f0d3c29dc8d1c3d8394ed9f4f4e7061ae))
* update klaviyo ui to new UI layout ([#493](https://github.com/rudderlabs/rudder-config-schema/issues/493)) ([97b6b8f](https://github.com/rudderlabs/rudder-config-schema/commit/97b6b8fd7e48cc8ea92d0a618075dd5e4fd91828))


### Bug Fixes

* include sendPageNameInSDK in includeKeys array ([#809](https://github.com/rudderlabs/rudder-config-schema/issues/809)) ([a7b3159](https://github.com/rudderlabs/rudder-config-schema/commit/a7b3159c55f8016a1cf6ebefb75f4896907f686a))

### [1.43.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.43.1...v1.43.2) (2023-08-01)


### Bug Fixes

* **ga4:** firebaseAppId config field issue ([3d1bccc](https://github.com/rudderlabs/rudder-config-schema/commit/3d1bccc3a06d70c5052347c51e4bb34865529727))

### [1.43.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.43.0...v1.43.1) (2023-07-28)

## [1.43.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.42.2...v1.43.0) (2023-07-24)


### Features

* **mixpanel:** add strict mode setting ([#753](https://github.com/rudderlabs/rudder-config-schema/issues/753)) ([626924d](https://github.com/rudderlabs/rudder-config-schema/commit/626924d2597926662d9093698bf20402ee046896))
* moved adobe analytics to new UI ([#759](https://github.com/rudderlabs/rudder-config-schema/issues/759)) ([fc1569e](https://github.com/rudderlabs/rudder-config-schema/commit/fc1569eab8932586676432f014d0c87333f43119))
* **stormly:** onboard new destiantion ([#769](https://github.com/rudderlabs/rudder-config-schema/issues/769)) ([f7767ee](https://github.com/rudderlabs/rudder-config-schema/commit/f7767eebef5d03d2a4be47286b5745087ca39a8d))
* updated db config ([#787](https://github.com/rudderlabs/rudder-config-schema/issues/787)) ([34bb15f](https://github.com/rudderlabs/rudder-config-schema/commit/34bb15f0f85397d6a2cfff2004cc91ca33be7ec5))
* **intercom:** feat(intercom): add config in dashboard to updateLastRequestAt ([b68bc14](https://github.com/rudderlabs/rudder-config-schema/commit/b68bc1489328cf9dd314a62b0c9a03e7cbbc075d))

### Bug Fixes

* fix schema incosistency ([#697](https://github.com/rudderlabs/rudder-config-schema/issues/697)) ([66e1259](https://github.com/rudderlabs/rudder-config-schema/commit/66e12590d625c879b264e4529f6e6561f3c89408))
* schema inconsistency ([#761](https://github.com/rudderlabs/rudder-config-schema/issues/761)) ([9c2dfa0](https://github.com/rudderlabs/rudder-config-schema/commit/9c2dfa0ccf17bb0002cff9738dfb4b722771152c))

### [1.42.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.42.1...v1.42.2) (2023-07-19)

### [1.42.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.42.0...v1.42.1) (2023-07-14)


### Bug Fixes

* updates klaviyo image ([812ff8a](https://github.com/rudderlabs/rudder-config-schema/commit/812ff8a76f5b0d9bafe60e8e01dcb16fe7b1d06a))

## [1.42.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.41.0...v1.42.0) (2023-07-13)


### Features

* **rockerbox:** update rockerBox ui-config with new mapping component schema structure ([8c9505b](https://github.com/rudderlabs/rudder-config-schema/commit/8c9505be3b9075203bcfe5a60cf32073bcc6abdd))


### Bug Fixes

* **iterable:** add dashboard config to update preferUserId and mergeNestedObjects ([#771](https://github.com/rudderlabs/rudder-config-schema/issues/771)) ([12f6914](https://github.com/rudderlabs/rudder-config-schema/commit/12f69144caaf4479c6208c873770796d61deaeab))

## [1.41.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.40.0...v1.41.0) (2023-07-10)


### Features

* add connectionMode check for datafile access token ([#751](https://github.com/rudderlabs/rudder-config-schema/issues/751)) ([2621d53](https://github.com/rudderlabs/rudder-config-schema/commit/2621d53f0ab0925f74135fa4a4f1cf111115bba3))
* **braze:** update preRequisite condition format based on config values ([#709](https://github.com/rudderlabs/rudder-config-schema/issues/709)) ([5f225b2](https://github.com/rudderlabs/rudder-config-schema/commit/5f225b26b64550f48103066a11a068f2c6e7e6eb))
* custom page event name amplitude ([#720](https://github.com/rudderlabs/rudder-config-schema/issues/720)) ([0998483](https://github.com/rudderlabs/rudder-config-schema/commit/0998483ef3b30d6d5dff6bce33295ca83754019a))
* factorsAI page,group support ([#724](https://github.com/rudderlabs/rudder-config-schema/issues/724)) ([957b6b8](https://github.com/rudderlabs/rudder-config-schema/commit/957b6b8b2ea87e44e75d58182edac956691bcf7c))


### Bug Fixes

* add enum for connectionMode instead of pattern ([#760](https://github.com/rudderlabs/rudder-config-schema/issues/760)) ([f00715d](https://github.com/rudderlabs/rudder-config-schema/commit/f00715da2f738b6b4400a611fb4049bc79ed1c99))
* added checks for required fields and pattern in schema ([#730](https://github.com/rudderlabs/rudder-config-schema/issues/730)) ([b1f0d68](https://github.com/rudderlabs/rudder-config-schema/commit/b1f0d68939be07a7c7555b4b442851124ecc1219))
* dynamicForm structure for sdk specific field ([#762](https://github.com/rudderlabs/rudder-config-schema/issues/762)) ([b6df1fd](https://github.com/rudderlabs/rudder-config-schema/commit/b6df1fd6488c9a67b74b9fc54c4899e455f947c3))
* fix schema generator script ([#750](https://github.com/rudderlabs/rudder-config-schema/issues/750)) ([f2bb48e](https://github.com/rudderlabs/rudder-config-schema/commit/f2bb48e8583d9c1c9fc1f7da9f238e53ce778765))
* make schema consistent with ui-config ([#678](https://github.com/rudderlabs/rudder-config-schema/issues/678)) ([50787b9](https://github.com/rudderlabs/rudder-config-schema/commit/50787b951155703f5321e0bee68a8b1301eae04a))
* schema and ui-config incosistency  ([#752](https://github.com/rudderlabs/rudder-config-schema/issues/752)) ([621c810](https://github.com/rudderlabs/rudder-config-schema/commit/621c8106fd2eb08a3d6aaaa58a6227dc355c2a62))
* schema generator script  ([#758](https://github.com/rudderlabs/rudder-config-schema/issues/758)) ([b68fb3b](https://github.com/rudderlabs/rudder-config-schema/commit/b68fb3bb7c115bf430cada8acf184676aa425a5e))
* schema validation inconsistency ([#686](https://github.com/rudderlabs/rudder-config-schema/issues/686)) ([a7434d2](https://github.com/rudderlabs/rudder-config-schema/commit/a7434d2190a5e1850e99c5c36bc28f6722b6892e))
* single select when mode is multiple and default pattern for dynamic custom form ([#732](https://github.com/rudderlabs/rudder-config-schema/issues/732)) ([2ac6eb9](https://github.com/rudderlabs/rudder-config-schema/commit/2ac6eb9c922ab8b174a25d095bdfb4be6ef18afb))

## [1.40.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.39.0...v1.40.0) (2023-07-04)


### Features

* ketch config added for a list of destinations ([108012a](https://github.com/rudderlabs/rudder-config-schema/commit/108012ae838f56d22b82782bc7640d287dc2a7f9))

## [1.39.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.38.1...v1.39.0) (2023-06-30)


### Features

* make twiiter ads visible in destination ([567791d](https://github.com/rudderlabs/rudder-config-schema/commit/567791d0e376f1afb9ec74713d21b4899ca82be7))


### Bug Fixes

* update regex to allow digit 0 for accountId ([#745](https://github.com/rudderlabs/rudder-config-schema/issues/745)) ([86c3160](https://github.com/rudderlabs/rudder-config-schema/commit/86c3160c12387ce1db0cd5668194cbd60f598379))

### [1.38.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.38.0...v1.38.1) (2023-06-28)


### Bug Fixes

* gav4 metrics and dimension configuration ([3c11edb](https://github.com/rudderlabs/rudder-config-schema/commit/3c11edbe399ad01c851ad7dbc65f8828c51321ba))

## [1.38.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.37.3...v1.38.0) (2023-06-23)


### Features

* **ga4:** enhance support for debug_view in device and hybrid connection modes ([#696](https://github.com/rudderlabs/rudder-config-schema/issues/696)) ([135dc81](https://github.com/rudderlabs/rudder-config-schema/commit/135dc81438bbf6cea02ac6fd67c79a6493fddf78))
* **klaviyo:** update label and footer note for primary identifier toggle ([#721](https://github.com/rudderlabs/rudder-config-schema/issues/721)) ([a364f93](https://github.com/rudderlabs/rudder-config-schema/commit/a364f9349683c4d2862986cbd4f27d653b921fda))
* **optimizely_fullstack:** update configuration and onboarded on new UI ([#706](https://github.com/rudderlabs/rudder-config-schema/issues/706)) ([af291e3](https://github.com/rudderlabs/rudder-config-schema/commit/af291e3c420bb2789831764f47d4db2838ddb42f))
* **profiles:** updated Profiles project Github URLs ([#715](https://github.com/rudderlabs/rudder-config-schema/issues/715)) ([646664c](https://github.com/rudderlabs/rudder-config-schema/commit/646664c734d0315552c0fbbf212d3e91b2ddf750))
* twiiter web conversions ([#694](https://github.com/rudderlabs/rudder-config-schema/issues/694)) ([7f2329b](https://github.com/rudderlabs/rudder-config-schema/commit/7f2329b9bbd4435860f4de2180155b8270f4f561))


### Bug Fixes

* diff to be printed properly in schema ci validation ([#727](https://github.com/rudderlabs/rudder-config-schema/issues/727)) ([c3edd76](https://github.com/rudderlabs/rudder-config-schema/commit/c3edd7698885e72a2c87d65196b853bcf1b09be7))
* pattern generalise function and schema diff in schema generator script ([#712](https://github.com/rudderlabs/rudder-config-schema/issues/712)) ([1115a0a](https://github.com/rudderlabs/rudder-config-schema/commit/1115a0a72e6e7ad8dcfd24bb5f34689d8a3e85f8))

### [1.37.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.37.2...v1.37.3) (2023-06-21)


### Bug Fixes

* updat git URLs and add hidden flag ([a93ce6c](https://github.com/rudderlabs/rudder-config-schema/commit/a93ce6cbd56a35011062ddd460e5c00a29d727fc))
* updates Profiles project Github URLs ([5e9684a](https://github.com/rudderlabs/rudder-config-schema/commit/5e9684a0426c81e2f7abf24a3a7ba87976f9cbc0))

### [1.37.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.37.1...v1.37.2) (2023-06-20)

### [1.37.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.37.0...v1.37.1) (2023-06-19)


### Bug Fixes

* updates intercom to v7.0.1 ([a820ae3](https://github.com/rudderlabs/rudder-config-schema/commit/a820ae381e9d6cc068fb14d1f446e26a3a74c186))

## [1.37.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.36.0...v1.37.0) (2023-06-12)


### Features

* **klaviyo:** update ui-config based on new api version ([#710](https://github.com/rudderlabs/rudder-config-schema/issues/710)) ([d1c571e](https://github.com/rudderlabs/rudder-config-schema/commit/d1c571e517a988e8ba49698ff410ab5ea1e02a84))
* onboard tiktok device mode integration ([#668](https://github.com/rudderlabs/rudder-config-schema/issues/668)) ([3f2e2cd](https://github.com/rudderlabs/rudder-config-schema/commit/3f2e2cdce1f4f97f2f5c01459b376fbe592928c7))


### Bug Fixes

* anyOf to be array and schema diff for allOf, anyOf in schema generator script ([#701](https://github.com/rudderlabs/rudder-config-schema/issues/701)) ([6086e4c](https://github.com/rudderlabs/rudder-config-schema/commit/6086e4ce39461c048cc5c4cd8c962692f8f552c7))
* eventMapping to allow only dropdown values ([#702](https://github.com/rudderlabs/rudder-config-schema/issues/702)) ([d2cece7](https://github.com/rudderlabs/rudder-config-schema/commit/d2cece79d893da8e0ae80483932a676b542f90d6))

## [1.36.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.35.0...v1.36.0) (2023-06-06)


### Features

* add support for wht lib project defitions ([#659](https://github.com/rudderlabs/rudder-config-schema/issues/659)) ([337e978](https://github.com/rudderlabs/rudder-config-schema/commit/337e9783ad38e68bbec23ee7343f2764bef6bd94))
* added Ketch integration for a list of destinations ([#685](https://github.com/rudderlabs/rudder-config-schema/issues/685)) ([526ee90](https://github.com/rudderlabs/rudder-config-schema/commit/526ee90fad75423b724b66c1ffc00b7cc00ffa7c))
* **pinterest:** update footer note ([9c3165b](https://github.com/rudderlabs/rudder-config-schema/commit/9c3165b36ccc7c01fc07efd6b2f6ce35ab053562))

## [1.35.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.34.0...v1.35.0) (2023-06-02)


### Features

* **shopify:** add disableClientSideIdentifier field in uiConfig ([#698](https://github.com/rudderlabs/rudder-config-schema/issues/698)) ([3f84471](https://github.com/rudderlabs/rudder-config-schema/commit/3f84471a3848d4862013c58eb23a50dd71c5d2c7))

## [1.34.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.33.2...v1.34.0) (2023-05-30)


### Features

* mixpanel deletion api ([#680](https://github.com/rudderlabs/rudder-config-schema/issues/680)) ([11dac5a](https://github.com/rudderlabs/rudder-config-schema/commit/11dac5a91fd873470eeb0c1cbf7e2ee4bfd19fd1))
* remove hidden flag for dynamic yield destination ([#687](https://github.com/rudderlabs/rudder-config-schema/issues/687)) ([b89dd82](https://github.com/rudderlabs/rudder-config-schema/commit/b89dd8236f9407fc8839c955b595f191ff347023))
* remove property mapping for other standard events in fb pixel ([#630](https://github.com/rudderlabs/rudder-config-schema/issues/630)) ([0c71e88](https://github.com/rudderlabs/rudder-config-schema/commit/0c71e88321e192ce9fe9aefca4a6a98cde42e1c6))


### Bug Fixes

* **bingads_audience:** add hashEmail field and enable cdkv2 ([#691](https://github.com/rudderlabs/rudder-config-schema/issues/691)) ([9062017](https://github.com/rudderlabs/rudder-config-schema/commit/90620172a58a8feef83c642f172f41ee760be8b4))
* s3 configs for access keys and iam roles for warehouse destinations ([#677](https://github.com/rudderlabs/rudder-config-schema/issues/677)) ([b48f2b0](https://github.com/rudderlabs/rudder-config-schema/commit/b48f2b0fab282b3c2fec660c70cf2c1e274d6abc))

### [1.33.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.33.1...v1.33.2) (2023-05-26)


### Bug Fixes

* update klaviyo to include a back-look window for events stream ([ae57fcc](https://github.com/rudderlabs/rudder-config-schema/commit/ae57fcc138cdfc1e2b44a470282b48e2943e6794))

### [1.33.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.33.0...v1.33.1) (2023-05-23)


### Bug Fixes

* hide dynamic yield ([ba9ee70](https://github.com/rudderlabs/rudder-config-schema/commit/ba9ee70882f464ba895fd0bfb5c4d8731ba1eee8))

## [1.33.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.32.0...v1.33.0) (2023-05-23)


### Features

* **google ads:** enable conversion label option ([#663](https://github.com/rudderlabs/rudder-config-schema/issues/663)) ([94b2858](https://github.com/rudderlabs/rudder-config-schema/commit/94b28581c46a0a12c31e54864fda155deab47a38))
* onboard dynamic yield destination ([#552](https://github.com/rudderlabs/rudder-config-schema/issues/552)) ([bb23ddd](https://github.com/rudderlabs/rudder-config-schema/commit/bb23ddd284f55818b60aaf858dcbd6bff14bc73a))


### Bug Fixes

* **ga4:** update field label and description ([#648](https://github.com/rudderlabs/rudder-config-schema/issues/648)) ([abd4f8c](https://github.com/rudderlabs/rudder-config-schema/commit/abd4f8c7a968bcecd914aa95100167b4f4131425))

## [1.32.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.31.1...v1.32.0) (2023-05-18)


### Features

* move Rockerbox to new UI form builder ([#660](https://github.com/rudderlabs/rudder-config-schema/issues/660)) ([110b690](https://github.com/rudderlabs/rudder-config-schema/commit/110b6900d80a34da07d32d81a5855206ea7cde06))

### [1.31.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.31.0...v1.31.1) (2023-05-17)


### Bug Fixes

* fix ui-config and schema for avroSchemas and embedAvroSchemaID fields in kafka destination ([#657](https://github.com/rudderlabs/rudder-config-schema/issues/657)) ([a390cc0](https://github.com/rudderlabs/rudder-config-schema/commit/a390cc041e88d6f4b04cef859689a8c83c7982fc))

## [1.31.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.30.5...v1.31.0) (2023-05-15)


### Features

* custom host for fullstory ([#619](https://github.com/rudderlabs/rudder-config-schema/issues/619)) ([52f1ad1](https://github.com/rudderlabs/rudder-config-schema/commit/52f1ad1e5a51874b8ccbb19ec668993d46219238))
* **GA4:** override configuration for client_id and session_id in GA hybrid mode ([#607](https://github.com/rudderlabs/rudder-config-schema/issues/607)) ([7d2acf6](https://github.com/rudderlabs/rudder-config-schema/commit/7d2acf6ddcdbe5e13e56f430709b6c8ee82ba84d))
* mixpanel deletion api ([#631](https://github.com/rudderlabs/rudder-config-schema/issues/631)) ([8c0d632](https://github.com/rudderlabs/rudder-config-schema/commit/8c0d6325de1e7462c00b7d4063278f798477ae78))
* support event filtering in a scalable way for hybrid mode ([#524](https://github.com/rudderlabs/rudder-config-schema/issues/524)) ([f8ef967](https://github.com/rudderlabs/rudder-config-schema/commit/f8ef9677521752c5bf8060050e22b10d084cb796))

### [1.30.5](https://github.com/rudderlabs/rudder-config-schema/compare/v1.30.4...v1.30.5) (2023-05-13)


### Bug Fixes

* updates stripe to 6.3.4 ([580ddaa](https://github.com/rudderlabs/rudder-config-schema/commit/580ddaa84c2b8f184792f5eda0a7a74dc68d7309))

### [1.30.4](https://github.com/rudderlabs/rudder-config-schema/compare/v1.30.3...v1.30.4) (2023-05-13)


### Bug Fixes

* updates stripe image to v6.3.3 ([05cf4f3](https://github.com/rudderlabs/rudder-config-schema/commit/05cf4f3811c9d242c011905537f0aa7ddc9af379))

### [1.30.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.30.2...v1.30.3) (2023-05-12)


### Bug Fixes

* fixes stripe api version issue ([471a8c9](https://github.com/rudderlabs/rudder-config-schema/commit/471a8c9aa5e13d35e37be6bfd6399798db4f360a))

### [1.30.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.30.1...v1.30.2) (2023-05-12)


### Bug Fixes

* resolve discrepancies in amplitude config files ([#637](https://github.com/rudderlabs/rudder-config-schema/issues/637)) ([543a9f6](https://github.com/rudderlabs/rudder-config-schema/commit/543a9f6121c5dae15628994dd92b7fdb90d512bf))

### [1.30.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.30.0...v1.30.1) (2023-05-10)

## [1.30.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.29.0...v1.30.0) (2023-05-09)


### Features

* alias call braze ([#625](https://github.com/rudderlabs/rudder-config-schema/issues/625)) ([b15cc40](https://github.com/rudderlabs/rudder-config-schema/commit/b15cc40c54285fa87790b705a9d083d6c1ce679c))
* onboard new source formsort  ([#606](https://github.com/rudderlabs/rudder-config-schema/issues/606)) ([6560241](https://github.com/rudderlabs/rudder-config-schema/commit/6560241a81818d0490aa0d68e884e6cd04930add))

### [1.28.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.28.2...v1.28.3) (2023-05-05)


### Features

* added blank audience support for criteo and fb audience, added warehouse settings for criteo ([#543](https://github.com/rudderlabs/rudder-config-schema/issues/543)) ([e0b64cc](https://github.com/rudderlabs/rudder-config-schema/commit/e0b64ccd2546685a2aa70e9234f43948f00dcfff))
* conversion label option added for google ads conversion events ([#602](https://github.com/rudderlabs/rudder-config-schema/issues/602)) ([80ffe00](https://github.com/rudderlabs/rudder-config-schema/commit/80ffe00e3900b48eab9ab88d70856a9ac0378741))
* **destination:** onboard bing ads audience destination ([#525](https://github.com/rudderlabs/rudder-config-schema/issues/525)) ([f7f76f2](https://github.com/rudderlabs/rudder-config-schema/commit/f7f76f26d72ce0ea48290750cc8e75881a90a8a5))
* enable group for intercom ([#583](https://github.com/rudderlabs/rudder-config-schema/issues/583)) ([0bef2dd](https://github.com/rudderlabs/rudder-config-schema/commit/0bef2ddded00ec95c9800916ab314798c5df1308))
* enable pinterest cdk ([#603](https://github.com/rudderlabs/rudder-config-schema/issues/603)) ([4465335](https://github.com/rudderlabs/rudder-config-schema/commit/4465335c82d3f12d860376849bd6f3ba663e8392))
* kafka via ssh redo reverted change ([#610](https://github.com/rudderlabs/rudder-config-schema/issues/610)) ([7dab511](https://github.com/rudderlabs/rudder-config-schema/commit/7dab511f132fe0463ee8aca34236f3d9a37252f8))
* singer marketo ([#614](https://github.com/rudderlabs/rudder-config-schema/issues/614)) ([6603c79](https://github.com/rudderlabs/rudder-config-schema/commit/6603c798ffa070555084d40ae71f9121e0b0b364))


### Bug Fixes

* **fb_custom_audience:** remove skip verify checkbox ([#612](https://github.com/rudderlabs/rudder-config-schema/issues/612)) ([8ddeafd](https://github.com/rudderlabs/rudder-config-schema/commit/8ddeafd76380b886ed901ad5c00db212d5f99dcc))
* removed adAccountId from shcema ([#618](https://github.com/rudderlabs/rudder-config-schema/issues/618)) ([d074a32](https://github.com/rudderlabs/rudder-config-schema/commit/d074a3279ff6a3aad0cbe86c2b4b17762c8f43ec))

## [1.29.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.28.2...v1.29.0) (2023-05-05)


### Features

* added blank audience support for criteo_audience ([8b2f76c](https://github.com/rudderlabs/rudder-config-schema/commit/8b2f76c1e7f153735b5a5e47ced94a8f14bc3597))
* added key for supporting blank audience for fb audience ([3ad957b](https://github.com/rudderlabs/rudder-config-schema/commit/3ad957b5c52d14721ea789642e09cc05ba332202))

### [1.28.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.28.1...v1.28.2) (2023-05-03)


### Bug Fixes

* empty schema for kafka to override config-be validator ([576c59a](https://github.com/rudderlabs/rudder-config-schema/commit/576c59a8c4ab008364f3e94d2f3c9bd289154506))
* updates klaviyo to 6.2.5 ([3a593ad](https://github.com/rudderlabs/rudder-integrations-config/pull/609/commits/3a593adb47b0897aa0dc91a3132a928ee45f2593))

### [1.28.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.28.0...v1.28.1) (2023-05-02)

## [1.28.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.27.0...v1.28.0) (2023-05-02)


### Features

* added audience support for criteo_audience ([#598](https://github.com/rudderlabs/rudder-config-schema/issues/598)) ([cbaa120](https://github.com/rudderlabs/rudder-config-schema/commit/cbaa120255ee2a827e8243c24e51514904eab05d))
* modified to return sshPublicKey to end user ([#585](https://github.com/rudderlabs/rudder-config-schema/issues/585)) ([fe9e125](https://github.com/rudderlabs/rudder-config-schema/commit/fe9e125dc966818b4db8f592f778eb0b5105e012))


### Bug Fixes

* **GA4:** updated broken link for capture page view ([#597](https://github.com/rudderlabs/rudder-config-schema/issues/597)) ([95f9a7f](https://github.com/rudderlabs/rudder-config-schema/commit/95f9a7f739702c5435d806f0007ae9b519cc93e6))

## [1.27.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.26.2...v1.27.0) (2023-04-26)


### Features

* hide shopify source from UI ([64b867c](https://github.com/rudderlabs/rudder-config-schema/commit/64b867c9be7de41634c4bfe383e2bfa1a59377ca))

### [1.26.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.26.1...v1.26.2) (2023-04-25)


### Bug Fixes

* revert kafka over ssh change via control-plane ([#591](https://github.com/rudderlabs/rudder-config-schema/issues/591)) ([ed835b8](https://github.com/rudderlabs/rudder-config-schema/commit/ed835b849c18a3a5db1f08caff96bacee608f9d9))

### [1.26.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.26.0...v1.26.1) (2023-04-25)


### Bug Fixes

* **pinterest:** remove cdk flag ([#587](https://github.com/rudderlabs/rudder-config-schema/issues/587)) ([898f17a](https://github.com/rudderlabs/rudder-config-schema/commit/898f17a1f09611c4bae15d1209fbb8fd567ceb27))

## [1.26.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.25.0...v1.26.0) (2023-04-25)


### Features

* **ga4:** override gtag session_id configuration option ([#559](https://github.com/rudderlabs/rudder-config-schema/issues/559)) ([14ea841](https://github.com/rudderlabs/rudder-config-schema/commit/14ea841d8db53fd4f5d2a941f4942d10f5e60581))
* **ga4:** update ui field name && description ([429b9f3](https://github.com/rudderlabs/rudder-config-schema/commit/429b9f3dcaff5ce3b4b785e78221d8eed6e1a9e4))
* move hardcoded ga dimensions and metrics ([#523](https://github.com/rudderlabs/rudder-config-schema/issues/523)) ([9c61fb3](https://github.com/rudderlabs/rudder-config-schema/commit/9c61fb31df5ccce083162faae66d8fa9c0dc7583))
* onboard leanplum destination new ui config ([#475](https://github.com/rudderlabs/rudder-config-schema/issues/475)) ([26edab1](https://github.com/rudderlabs/rudder-config-schema/commit/26edab1d753a9e8bf7e993dbdaa76883d2fdd738))
* **pinterest:** version update ([#546](https://github.com/rudderlabs/rudder-config-schema/issues/546)) ([dd245b8](https://github.com/rudderlabs/rudder-config-schema/commit/dd245b899fa00c89dee0b4dfff72317d20961efb))
* support connection to kafka over ssh for growth customer ([#535](https://github.com/rudderlabs/rudder-config-schema/issues/535)) ([d18e45a](https://github.com/rudderlabs/rudder-config-schema/commit/d18e45a60d4a26901db42ac1905a5406f9f67b65))


### Bug Fixes

* renaming blacklist to denylist and whitelist to allowlist ([#581](https://github.com/rudderlabs/rudder-config-schema/issues/581)) ([4f9a9f7](https://github.com/rudderlabs/rudder-config-schema/commit/4f9a9f78203d743e2c16785ad23ea68f13e5382b))

## [1.25.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.24.1...v1.25.0) (2023-04-24)


### Features

* **pinterest:** update secretKeys ([#575](https://github.com/rudderlabs/rudder-config-schema/issues/575)) ([1ec812e](https://github.com/rudderlabs/rudder-config-schema/commit/1ec812eeef874eca2239f7fbfc336afce99c075f))
* **pinterest:** version update  ([#573](https://github.com/rudderlabs/rudder-config-schema/issues/573)) ([7ca6c71](https://github.com/rudderlabs/rudder-config-schema/commit/7ca6c716d96a7ec53190698adeb911a21d2cfb04))

### [1.24.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.24.0...v1.24.1) (2023-04-21)


### Bug Fixes

* revert displayNames for BingAds, GA, Kissmetrics ([b5645d5](https://github.com/rudderlabs/rudder-config-schema/commit/b5645d590bda0ce7ae89daadbe57cc78dbb96680))

## [1.24.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.23.1...v1.24.0) (2023-04-20)


### Features

* **ga4:** override gtag session_id configuration option ([#565](https://github.com/rudderlabs/rudder-config-schema/issues/565)) ([92813a3](https://github.com/rudderlabs/rudder-config-schema/commit/92813a3c6e1d73c0a8581938c043dd0aefc376fa))

### [1.23.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.23.0...v1.23.1) (2023-04-19)


### Bug Fixes

* updates shopify to 6.2.3 ([08e41d2](https://github.com/rudderlabs/rudder-config-schema/commit/08e41d2d46d4a01fd53be57041437d23a664fa36))

## [1.23.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.22.1...v1.23.0) (2023-04-17)


### Features

* braze new UI ([#542](https://github.com/rudderlabs/rudder-config-schema/issues/542)) ([a8fa48c](https://github.com/rudderlabs/rudder-config-schema/commit/a8fa48c1f1773cb1f086b55f0bef77ce19593e50))
* **mixpanel:** add identity merge dropdown ([#517](https://github.com/rudderlabs/rudder-config-schema/issues/517)) ([0113e4b](https://github.com/rudderlabs/rudder-config-schema/commit/0113e4bb508d73ede5bbfa5df91ab0af4dc85d9e))


### Bug Fixes

* **cdk v2:** putting webhook back to cdk v2 ([#556](https://github.com/rudderlabs/rudder-config-schema/issues/556)) ([d47f1b7](https://github.com/rudderlabs/rudder-config-schema/commit/d47f1b707eb509887699d576936b0b46f833826d))
* **GA4:** remove send_to parameter as configurable option  ([#522](https://github.com/rudderlabs/rudder-config-schema/issues/522)) ([f07ab0f](https://github.com/rudderlabs/rudder-config-schema/commit/f07ab0f7fda59af78b779ab106ed3a3896aaec5b))

### [1.22.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.22.0...v1.22.1) (2023-04-17)


### Bug Fixes

* **cdk v2:** temporarily moving webhook from cdk v2 to native ([de7a6f4](https://github.com/rudderlabs/rudder-config-schema/commit/de7a6f4bc4710a294ee53cb5d6330309b1d3352d))

## [1.22.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.21.3...v1.22.0) (2023-04-13)


### Features

* braze UI update ([#544](https://github.com/rudderlabs/rudder-config-schema/issues/544)) ([e48f509](https://github.com/rudderlabs/rudder-config-schema/commit/e48f509f73e52eb51b3c16f924992e2a46032faa))

### [1.21.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.21.2...v1.21.3) (2023-04-12)


### Bug Fixes

* set supportsDestinationSyncMode flag to false ([5981c94](https://github.com/rudderlabs/rudder-config-schema/commit/5981c94a02c42d000f57df70c1c94f2c1be5005f))

### [1.21.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.21.1...v1.21.2) (2023-04-12)

### [1.21.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.21.0...v1.21.1) (2023-04-11)


### Bug Fixes

* updates amplitude to 5.3.0 ([e1fb0e8](https://github.com/rudderlabs/rudder-config-schema/commit/e1fb0e8a0d58998a4f33e20f0456ea37076686de))
* updates hubspot to 6.2.4 ([ba48524](https://github.com/rudderlabs/rudder-config-schema/commit/ba48524d36c239156d459ad9cebd1a638bd42a26))

## [1.21.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.20.4...v1.21.0) (2023-04-11)


### Features

* enhancement gaoc store conversion ([#473](https://github.com/rudderlabs/rudder-config-schema/issues/473)) ([c0324b4](https://github.com/rudderlabs/rudder-config-schema/commit/c0324b4f56822cdf4b0140cbb1a445b4411ba846))


### Bug Fixes

* make Ad Account id field optional for FB Custom Audience ([#521](https://github.com/rudderlabs/rudder-config-schema/issues/521)) ([15136dd](https://github.com/rudderlabs/rudder-config-schema/commit/15136dde0bfb00991e8ecf515ea07382c1d24b26))

### [1.20.4](https://github.com/rudderlabs/rudder-config-schema/compare/v1.20.3...v1.20.4) (2023-04-06)


### Bug Fixes

* copy update to ga4 ([#518](https://github.com/rudderlabs/rudder-config-schema/issues/518)) ([7c52d57](https://github.com/rudderlabs/rudder-config-schema/commit/7c52d57f717c50a03795c0d1f699856fc15bcf57))

### [1.20.3](https://github.com/rudderlabs/rudder-config-schema/compare/v1.20.2...v1.20.3) (2023-04-06)


### Bug Fixes

* added device mode support for a flutter source to appsflyer destination ([#514](https://github.com/rudderlabs/rudder-config-schema/issues/514)) ([02a6d84](https://github.com/rudderlabs/rudder-config-schema/commit/02a6d843e7fd7b62efd73249415b4c9c275d6a87))

### [1.20.2](https://github.com/rudderlabs/rudder-config-schema/compare/v1.20.1...v1.20.2) (2023-04-05)

### [1.20.1](https://github.com/rudderlabs/rudder-config-schema/compare/v1.20.0...v1.20.1) (2023-04-04)

## [1.20.0](https://github.com/rudderlabs/rudder-config-schema/compare/v1.19.0...v1.20.0) (2023-04-04)


### Features

* **klaviyo:** make private API kay mandatory ([#501](https://github.com/rudderlabs/rudder-config-schema/issues/501)) ([a2d26b8](https://github.com/rudderlabs/rudder-config-schema/commit/a2d26b8d3a1e8faa463585545411b329ee1b950e))


### Bug Fixes

* impact error message and test update ([#499](https://github.com/rudderlabs/rudder-config-schema/issues/499)) ([de7d78f](https://github.com/rudderlabs/rudder-config-schema/commit/de7d78f67554f16c35bb0509fe0fd8f37a6adca2))

## [1.19.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.18.1...v1.19.0) (2023-04-04)


### Features

* added sync type, supproted sources, and support vdm ([#455](https://github.com/rudderlabs/rudder-config-schema/issues/455)) ([635dce1](https://github.com/rudderlabs/rudder-config-schema/commit/635dce1b34481a58695d9e44e89d480f3a1d0888))
* **goole_ads:** add allow enhaced conversions toggle ([#474](https://github.com/rudderlabs/rudder-config-schema/issues/474)) ([d71c9d8](https://github.com/rudderlabs/rudder-config-schema/commit/d71c9d861309e5a7ab9f0b7550dc9fce2ad3dfa2))
* **integrations:** onboarding webhook CDKv2 for hosted ([#477](https://github.com/rudderlabs/rudder-config-schema/issues/477)) ([08710ff](https://github.com/rudderlabs/rudder-config-schema/commit/08710ff3528621a279781e34d9a6739f6ad85d15))


### Bug Fixes

* removes extract support for cloud destinations ([#494](https://github.com/rudderlabs/rudder-config-schema/issues/494)) ([20f989d](https://github.com/rudderlabs/rudder-config-schema/commit/20f989d3b2ebed552068da6c66adc8d809a9aa5c))

### [1.18.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.18.0...1.18.1) (2023-03-28)


### Bug Fixes

* udate zendesk support source  image version ([959ea67](https://github.com/rudderlabs/rudder-config-schema/commit/959ea67b71085bef93f84dfcdd7001185e976d47))

## [1.18.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.17.1...1.18.0) (2023-03-28)


### Bug Fixes

* **optimizely_fullstack:** filter identify events  ([#482](https://github.com/rudderlabs/rudder-config-schema/issues/482)) ([3dcc917](https://github.com/rudderlabs/rudder-config-schema/commit/3dcc917730fb8c2a3d0e8c0fb31d993b23289b97))

### [1.17.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.17.0...1.17.1) (2023-03-27)

## [1.17.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.16.0...1.17.0) (2023-03-23)


### Features

* moved oneTrustCookieCategories field to defaultConfig ([#456](https://github.com/rudderlabs/rudder-config-schema/issues/456)) ([eccf357](https://github.com/rudderlabs/rudder-config-schema/commit/eccf35751916879255dd25848a34912b13298135))
* moved oneTrustCookieCategories field to defaultConfig ([#456](https://github.com/rudderlabs/rudder-config-schema/issues/456)) ([f527af7](https://github.com/rudderlabs/rudder-config-schema/commit/f527af765254598c0670bed9e43509ff174271a7))
* **snowflake:** drop cloud provider from src ui-config ([#449](https://github.com/rudderlabs/rudder-config-schema/issues/449)) ([fc6d33c](https://github.com/rudderlabs/rudder-config-schema/commit/fc6d33c2d4b4b201fa9ef02fc54a75f9e695bad1))


### Bug Fixes

* destination name revamp to latest standard ([#459](https://github.com/rudderlabs/rudder-config-schema/issues/459)) ([44b243b](https://github.com/rudderlabs/rudder-config-schema/commit/44b243b14cb8a9e2608f321845b5555297b4d4b1))

## [1.16.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.15.1...1.16.0) (2023-03-21)


### Features

* **clevertap:** add support for indonesia and middle east regions ([#460](https://github.com/rudderlabs/rudder-config-schema/issues/460)) ([205ceb5](https://github.com/rudderlabs/rudder-config-schema/commit/205ceb5cfb94b67ee6eed59c4e731fa91f503b75))
* remove beta tag from courier ([#465](https://github.com/rudderlabs/rudder-config-schema/issues/465)) ([114b164](https://github.com/rudderlabs/rudder-config-schema/commit/114b164612bebaa6c666fcb84ecfe95967044f36))

### [1.15.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.15.0...1.15.1) (2023-03-20)

## [1.15.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.14.0...1.15.0) (2023-03-14)


### Features

* default role based auth to true for all AWS dests using roleBaseAuth ([#447](https://github.com/rudderlabs/rudder-config-schema/issues/447)) ([f2925cc](https://github.com/rudderlabs/rudder-config-schema/commit/f2925cca2a590d9c22d1cdc51e055a9d0cc9dea2))


### Bug Fixes

* remove dest pipedrive by using hidden flag ([#453](https://github.com/rudderlabs/rudder-config-schema/issues/453)) ([bd8cb89](https://github.com/rudderlabs/rudder-config-schema/commit/bd8cb89820438685becb9f7cafbc3f5064b34b66))

## [1.14.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.13.1...1.14.0) (2023-03-13)


### Features

* remove supportedMessageTypes for Firehose ([#450](https://github.com/rudderlabs/rudder-config-schema/issues/450)) ([623f897](https://github.com/rudderlabs/rudder-config-schema/commit/623f897fcb348465c520e61113b7e0dc37b5c547))

### [1.13.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.13.0...1.13.1) (2023-03-13)


### Features

* enable moengage source ([#448](https://github.com/rudderlabs/rudder-config-schema/issues/448)) ([f8b2320](https://github.com/rudderlabs/rudder-config-schema/commit/f8b23206c75aca187de5c837766d9d0862e011f2))
* ga4 new ui layout ([#389](https://github.com/rudderlabs/rudder-config-schema/issues/389)) ([c03ce2f](https://github.com/rudderlabs/rudder-config-schema/commit/c03ce2f6690ff90a442668ccc26ea328010aaf70))
* mautic: support self hosted instance ([#424](https://github.com/rudderlabs/rudder-config-schema/issues/424)) ([afda253](https://github.com/rudderlabs/rudder-config-schema/commit/afda253d3d7fe73297caf10189e7a95e132f06f4))
* moengage alias call ([#445](https://github.com/rudderlabs/rudder-config-schema/issues/445)) ([33e3965](https://github.com/rudderlabs/rudder-config-schema/commit/33e3965d63bc77a94c3a429860d5342003f6e113))
* moving sfmc to router ([#443](https://github.com/rudderlabs/rudder-config-schema/issues/443)) ([ab0255d](https://github.com/rudderlabs/rudder-config-schema/commit/ab0255d5b1fc4d4b314f4814757e0a9cc84d9bcf))

## [1.13.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.12.0...1.13.0) (2023-03-09)


### Features

* add missing schema and ui validations for top 40 destination ([#355](https://github.com/rudderlabs/rudder-config-schema/issues/355)) ([050f3da](https://github.com/rudderlabs/rudder-config-schema/commit/050f3daf577d9baa952ee93d5696e3c16358d17b))
* **AM:** add supportedConnectionModes   ([#438](https://github.com/rudderlabs/rudder-config-schema/issues/438)) ([09b119c](https://github.com/rudderlabs/rudder-config-schema/commit/09b119c1d70d9f87b696b36b0be5328471f2b53f))


### Bug Fixes

* missing consent settings for FB ([fdeca41](https://github.com/rudderlabs/rudder-config-schema/commit/fdeca4101aa79177d83bc831792e8f0362a4caf9))
* missing consent settings schema for FB ([524a8b1](https://github.com/rudderlabs/rudder-config-schema/commit/524a8b1393c450d2cbbd4e46ef33016d78cb89c4))
* missing schema testcase for FB ([5376a0f](https://github.com/rudderlabs/rudder-config-schema/commit/5376a0f387049361426e074e0d709a4f09ae0f50))

## [1.12.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.11.1...1.12.0) (2023-03-07)


### Features

* introduced external_id flag  ([#425](https://github.com/rudderlabs/rudder-config-schema/issues/425)) ([47b2ae3](https://github.com/rudderlabs/rudder-config-schema/commit/47b2ae3af21ebcf81305d5f03c85143a7605cfd7))
* moved oneTrustCookieCategories to default config and made available for cloud mode ([#403](https://github.com/rudderlabs/rudder-config-schema/issues/403)) ([12c7ee8](https://github.com/rudderlabs/rudder-config-schema/commit/12c7ee82457ffda2c1d2299cf3ef2e235a941340))


### Bug Fixes

* fbPixel UI Config ([#435](https://github.com/rudderlabs/rudder-config-schema/issues/435)) ([79e4b3d](https://github.com/rudderlabs/rudder-config-schema/commit/79e4b3d348a98de50337ae3c626de3bcac6e2a3e))
* reverting an unwanted change, adding connectionMode field back to uiConfig ([#433](https://github.com/rudderlabs/rudder-config-schema/issues/433)) ([a6a07f5](https://github.com/rudderlabs/rudder-config-schema/commit/a6a07f5da55f960f805ee21365d86e5e74f582c7))
* singer-shopify image version ([#432](https://github.com/rudderlabs/rudder-config-schema/issues/432)) ([c715761](https://github.com/rudderlabs/rudder-config-schema/commit/c715761ebea1ca2d830a69c7e7c52e3f582c9773))

### [1.11.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.11.0...1.11.1) (2023-03-03)


### Features

* add connection mode to AM ([#422](https://github.com/rudderlabs/rudder-config-schema/issues/422)) ([dabe652](https://github.com/rudderlabs/rudder-config-schema/commit/dabe65217c67b971ecb496d9340e3c4b190a4f3b))

## [1.11.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.10.0...1.11.0) (2023-03-02)

## [1.10.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.9.0...1.10.0) (2023-02-28)


### Features

* add beta to courier destination ([#409](https://github.com/rudderlabs/rudder-config-schema/issues/409)) ([93fe0ed](https://github.com/rudderlabs/rudder-config-schema/commit/93fe0edae50f1f71e15d8cb40ef55ce31dd246c2))
* upgrade ga version to 5.1.0 ([#354](https://github.com/rudderlabs/rudder-config-schema/issues/354)) ([29c5d11](https://github.com/rudderlabs/rudder-config-schema/commit/29c5d11f6994657412b2a6a779d44f79a889a8f4))

## [1.9.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.8.2...1.9.0) (2023-02-27)


### Features

* added roles for snoflake ([78f6e0d](https://github.com/rudderlabs/rudder-config-schema/commit/78f6e0d01df7ac544722e65dd548879615616ca3))

### [1.8.2](https://github.com/rudderlabs/rudder-config-schema/compare/1.8.1...1.8.2) (2023-02-27)

### [1.8.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.8.0...1.8.1) (2023-02-27)


### Features

* added customerio group call support ([#382](https://github.com/rudderlabs/rudder-config-schema/issues/382)) ([19cfdb5](https://github.com/rudderlabs/rudder-config-schema/commit/19cfdb51e13cb3d462517ae22478903ed01b1ff7))
* added new destination vitally ([#406](https://github.com/rudderlabs/rudder-config-schema/issues/406)) ([7a11e32](https://github.com/rudderlabs/rudder-config-schema/commit/7a11e322308d09ac7616e9ec4d6863825fa17e7d))
* onboard destination courier ([#379](https://github.com/rudderlabs/rudder-config-schema/issues/379)) ([22d124a](https://github.com/rudderlabs/rudder-config-schema/commit/22d124a2e1110cf96d7aefe73d50a6935def1560))
* upgrade stripe version to 5.3.0 ([#399](https://github.com/rudderlabs/rudder-config-schema/issues/399)) ([659aae1](https://github.com/rudderlabs/rudder-config-schema/commit/659aae1cf17f68157ff317f12a84e7202df02f05))

## [1.8.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.7.2...1.8.0) (2023-02-21)


### Bug Fixes

* use node 16 for test coverage ([#395](https://github.com/rudderlabs/rudder-config-schema/issues/395)) ([4f447e4](https://github.com/rudderlabs/rudder-config-schema/commit/4f447e4314da94f549a834fe424727919a3290d8))

### [1.7.2](https://github.com/rudderlabs/rudder-config-schema/compare/1.7.1...1.7.2) (2023-02-17)

### [1.7.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.7.0...1.7.1) (2023-02-16)


### Features

* **ga4:** add sent_to parameter ([#381](https://github.com/rudderlabs/rudder-config-schema/issues/381)) ([bb4fd20](https://github.com/rudderlabs/rudder-config-schema/commit/bb4fd20086f617bc9e270b556b1c60522d6c0afc))


### Bug Fixes

* destination transformation change from processor to router ([#347](https://github.com/rudderlabs/rudder-config-schema/issues/347)) ([3e0f05d](https://github.com/rudderlabs/rudder-config-schema/commit/3e0f05d5c7479b39a72f478aa607c098e3636c25))

## [1.7.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.6.5...1.7.0) (2023-02-14)


### Features

* for amplitude moved oneTrustCookieCategory field to sdkTemplate ([#375](https://github.com/rudderlabs/rudder-config-schema/issues/375)) ([d02f82b](https://github.com/rudderlabs/rudder-config-schema/commit/d02f82b34090b459a7ced90e9db0afda1eac8755))
* for amplitude, moved oneTrustCookieCategory field to sdkTemplate in uiConfig ([b5820aa](https://github.com/rudderlabs/rudder-config-schema/commit/b5820aaaa10ffd146ea097264bac4759c04e7732))

### [1.6.5](https://github.com/rudderlabs/rudder-config-schema/compare/1.6.4...1.6.5) (2023-02-13)

### [1.6.4](https://github.com/rudderlabs/rudder-config-schema/compare/1.6.3...1.6.4) (2023-02-10)


### Features

* adds singer shopify ([98d1057](https://github.com/rudderlabs/rudder-config-schema/commit/98d1057e50c0793ffd23ed7317b98ec14ef13621))
* updates mixpanel image ([d86d0c2](https://github.com/rudderlabs/rudder-config-schema/commit/d86d0c2bccc5644a0f44aab81165f6b76b7aee39))

### [1.6.3](https://github.com/rudderlabs/rudder-config-schema/compare/1.6.2...1.6.3) (2023-02-07)

### [1.6.2](https://github.com/rudderlabs/rudder-config-schema/compare/1.6.1...1.6.2) (2023-02-07)


### Features

* added support for  both click event and dynamic remarketing events ([#309](https://github.com/rudderlabs/rudder-config-schema/issues/309)) ([2d8a2b4](https://github.com/rudderlabs/rudder-config-schema/commit/2d8a2b420fa97d76565190ebb37b7b462c9de0af))


### Bug Fixes

* **facebook_pixel:** validation inconsistency in ui and schema ([#356](https://github.com/rudderlabs/rudder-config-schema/issues/356)) ([9b4e48d](https://github.com/rudderlabs/rudder-config-schema/commit/9b4e48d2c49aae203b11fef35099b6a2998ce51b))
* update googleAds config  ([#364](https://github.com/rudderlabs/rudder-config-schema/issues/364)) ([e2abc96](https://github.com/rudderlabs/rudder-config-schema/commit/e2abc9609bd884bf6934cf12f6eade9c204cfe73))

### [1.6.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.6.0...1.6.1) (2023-02-03)


### Features

* onboarding Lemnisk device mode ([#326](https://github.com/rudderlabs/rudder-config-schema/issues/326)) ([e64f957](https://github.com/rudderlabs/rudder-config-schema/commit/e64f957d9fd5d4b8d4d7ea75c9be44f172b83f6e))

## [1.6.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.5.0...1.6.0) (2023-02-02)


### Features

* add time window layout to s3 datalake glue ([#348](https://github.com/rudderlabs/rudder-config-schema/issues/348)) ([784bd3f](https://github.com/rudderlabs/rudder-config-schema/commit/784bd3fca1f50899430c544608cee4234cf858e9))
* added catalog for databricks ([#253](https://github.com/rudderlabs/rudder-config-schema/issues/253)) ([#338](https://github.com/rudderlabs/rudder-config-schema/issues/338)) ([56e9bf8](https://github.com/rudderlabs/rudder-config-schema/commit/56e9bf8c5fa76200c0611833673b648d0109fc5c))
* added OneTrust consent support for mobile device modes ([19454ee](https://github.com/rudderlabs/rudder-config-schema/commit/19454ee8b72a8e0d6f7348fbc02ae860323623a4))
* added use rudder storage option to deltalake ([#349](https://github.com/rudderlabs/rudder-config-schema/issues/349)) ([3ad3317](https://github.com/rudderlabs/rudder-config-schema/commit/3ad3317b17e0a5f2b8074c35c3863507d1a6cdd4))
* **CDK v2:** enabling CDK v2 comparison for webhook ([#341](https://github.com/rudderlabs/rudder-config-schema/issues/341)) ([33e59c5](https://github.com/rudderlabs/rudder-config-schema/commit/33e59c5c43334f567689de70e971081df093f661))
* **destination:** onboard criteo audience integration ([#320](https://github.com/rudderlabs/rudder-config-schema/issues/320)) ([fd6fbb6](https://github.com/rudderlabs/rudder-config-schema/commit/fd6fbb61ead9b7a576a9f32326336a302f35a0da))
* **integration:** rockerbox- revert adding support for custom properties ([#345](https://github.com/rudderlabs/rudder-config-schema/issues/345)) ([2de567a](https://github.com/rudderlabs/rudder-config-schema/commit/2de567a37943f1d95621f35b6d58a93f49b99f75))
* **mailchimp:** add support for track call ([#327](https://github.com/rudderlabs/rudder-config-schema/issues/327)) ([16ce89a](https://github.com/rudderlabs/rudder-config-schema/commit/16ce89afa5a6faa76f3877365b524cf46ae1d3e9))
* **optimizely:** add fullstack cloude mode support ([#317](https://github.com/rudderlabs/rudder-config-schema/issues/317)) ([cda7dd5](https://github.com/rudderlabs/rudder-config-schema/commit/cda7dd594cdc4dafc0f3e77b43faa18686347fd0))


### Bug Fixes

* add supportedMessageTypes in GAEC ([#339](https://github.com/rudderlabs/rudder-config-schema/issues/339)) ([8a93e92](https://github.com/rudderlabs/rudder-config-schema/commit/8a93e92276e70268f5e49c0de94cc9553b24ee56))
* add tag option to standard-version command ([fc8264b](https://github.com/rudderlabs/rudder-config-schema/commit/fc8264b543005a6a6ed6e4077d8125a7b9f60480))
* adobe_analytics schema regex ([#325](https://github.com/rudderlabs/rudder-config-schema/issues/325)) ([9751dba](https://github.com/rudderlabs/rudder-config-schema/commit/9751dba7c141e8507edcb452a4da03d13b4b6351))
* default blockPageViewEvent enabled to prevent duplicate page calls ([#340](https://github.com/rudderlabs/rudder-config-schema/issues/340)) ([24f8fcf](https://github.com/rudderlabs/rudder-config-schema/commit/24f8fcfec22cf06849bfed76f08584024c109489))
* optimizely fullstack schema ([#344](https://github.com/rudderlabs/rudder-config-schema/issues/344)) ([e42af44](https://github.com/rudderlabs/rudder-config-schema/commit/e42af44f05ed72c51c590839b635b18e7808e2df))

## [1.5.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.4.1...1.5.0) (2023-01-25)


### Features

* **integration:** rockerbox- add support for custom properties ([#315](https://github.com/rudderlabs/rudder-config-schema/issues/315)) ([a06c9d5](https://github.com/rudderlabs/rudder-config-schema/commit/a06c9d539b9aebef04e85f05515366707c54762a))


### Bug Fixes

* **changelog:** fixing changelog for release 1.4.0, 1.3.7 and 1.3.4 ([#333](https://github.com/rudderlabs/rudder-config-schema/issues/333)) ([b2d5604](https://github.com/rudderlabs/rudder-config-schema/commit/b2d5604abe825c81acab638464b9de224c08a3fb))

### [1.4.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.4.0...1.4.1) (2023-01-24)


### Bug Fixes

* move mp,zendesk,sfmc to processor ([7433e22](https://github.com/rudderlabs/rudder-config-schema/commit/7433e229c1426a7cd5d0aefc2fd94442170b9e45))

## [1.4.0](https://github.com/rudderlabs/rudder-config-schema/compare/1.3.7...1.4.0) (2023-01-24)


### Features

* **destination:** onboard lemnisk integration ([#306](https://github.com/rudderlabs/rudder-config-schema/issues/306)) ([392a9d1](https://github.com/rudderlabs/rudder-config-schema/commit/392a9d1ae1be9f4046c4eeea0f49b1b9166a5fcd))
* ga4 hybrid mode support ([#316](https://github.com/rudderlabs/rudder-config-schema/issues/316)) ([724e865](https://github.com/rudderlabs/rudder-config-schema/commit/724e86516a8b5d86aefeb3db6da0e54ac1ebc569))
* updated the ui-config of amplitude to version2 ([#318](https://github.com/rudderlabs/rudder-config-schema/issues/318)) ([caa8bf8](https://github.com/rudderlabs/rudder-config-schema/commit/caa8bf8108fe213c6162eb800a2b17e549330925))


### Bug Fixes

* disables skills resource in freshdesk ([f2c7343](https://github.com/rudderlabs/rudder-config-schema/commit/f2c7343bb7c411685c92609d67bffdfd59bc3b64))

### [1.3.7](https://github.com/rudderlabs/rudder-config-schema/compare/1.3.6...1.3.7) (2023-01-18)


### Features

* add axeptio into prod ([#302](https://github.com/rudderlabs/rudder-config-schema/issues/302)) ([231db08](https://github.com/rudderlabs/rudder-config-schema/commit/231db0873b9bd948521d69fa7cc25efdd621a394))
* add microsoft clarity to prod ([#275](https://github.com/rudderlabs/rudder-config-schema/issues/275)) ([9327566](https://github.com/rudderlabs/rudder-config-schema/commit/9327566284652fb48c98da3ca31776661df03e66))
* added catalog for databricks ([#253](https://github.com/rudderlabs/rudder-config-schema/issues/253)) ([#308](https://github.com/rudderlabs/rudder-config-schema/issues/308)) ([4446798](https://github.com/rudderlabs/rudder-config-schema/commit/4446798083cff92760b5dac7ee6b7d2a9939e0c9))
* update footernote in bigquerystream ([#271](https://github.com/rudderlabs/rudder-config-schema/issues/271)) ([4aeaa42](https://github.com/rudderlabs/rudder-config-schema/commit/4aeaa42240d237e784bb8ea397ad69a003573dc4))


### Bug Fixes

* bing ads updated image ([#292](https://github.com/rudderlabs/rudder-config-schema/issues/292)) ([e3891c1](https://github.com/rudderlabs/rudder-config-schema/commit/e3891c1a8ca2567a95e398d1dfbceefa6013edc5))

### [1.3.6](https://github.com/rudderlabs/rudder-config-schema/compare/1.3.5...1.3.6) (2023-01-13)


### Bug Fixes

* reenable ga4 page call support for cloud mode ([#299](https://github.com/rudderlabs/rudder-config-schema/issues/299)) ([8bf3643](https://github.com/rudderlabs/rudder-config-schema/commit/8bf3643c4edd268a562f67f79f4a0b3ea22248d1))

### [1.3.5](https://github.com/rudderlabs/rudder-config-schema/compare/1.3.4...1.3.5) (2023-01-13)


### Bug Fixes

* enanble pro and enterpise for cdkv2 comparison test ([#293](https://github.com/rudderlabs/rudder-config-schema/issues/293)) ([a6593dc](https://github.com/rudderlabs/rudder-config-schema/commit/a6593dcac8f96d2ad925121095ce307a3daabe5a))

### [1.3.4](https://github.com/rudderlabs/rudder-config-schema/compare/1.3.3...1.3.4) (2023-01-13)

### [1.3.3](https://github.com/rudderlabs/rudder-config-schema/compare/1.3.2...1.3.3) (2023-01-13)


### Bug Fixes

* enable cdkv2 for algolia and pinterest ([630644e](https://github.com/rudderlabs/rudder-config-schema/commit/630644e5466d5d624e76f52dd37d1524e71ef499))
* revert a specific commit from [#253](https://github.com/rudderlabs/rudder-config-schema/issues/253) ([#284](https://github.com/rudderlabs/rudder-config-schema/issues/284)) ([856c9b9](https://github.com/rudderlabs/rudder-config-schema/commit/856c9b91c3f33bef5ca8c46b1d0b751629574b8f))

### [1.3.2](https://github.com/rudderlabs/rudder-config-schema/compare/1.3.1...1.3.2) (2023-01-12)


### Bug Fixes

* hotfix intercom image update ([#280](https://github.com/rudderlabs/rudder-config-schema/issues/280)) ([0aeef10](https://github.com/rudderlabs/rudder-config-schema/commit/0aeef10eed47b0715fd878c2753c0c298ab794b3))

### [1.3.1](https://github.com/rudderlabs/rudder-config-schema/compare/1.3.0...1.3.1) (2023-01-12)


### Bug Fixes

* destination transformation change from processor to router ([#246](https://github.com/rudderlabs/rudder-config-schema/issues/246)) ([2c3b461](https://github.com/rudderlabs/rudder-config-schema/commit/2c3b46186db5e5d286c293a1af644a98f82d2123))

## [1.3.0](https://github.com/rudderlabs/rudder-config-schema/compare/a615d2b76ce7cf7cebb5c1241806b5de3de2f857...1.3.0) (2023-01-12)


### Features

* add config for enabling iam role for streaming destinations ([#121](https://github.com/rudderlabs/rudder-config-schema/issues/121)) ([0ec3a1e](https://github.com/rudderlabs/rudder-config-schema/commit/0ec3a1e79a9c8ed49f45f3f2f60d5783691cf086))
* add validations and made it a node repo ([a615d2b](https://github.com/rudderlabs/rudder-config-schema/commit/a615d2b76ce7cf7cebb5c1241806b5de3de2f857))
* added block pageview toggle ([#264](https://github.com/rudderlabs/rudder-config-schema/issues/264)) ([2f4f48c](https://github.com/rudderlabs/rudder-config-schema/commit/2f4f48c64c6135e1a4abdc693ab78d6cbb12b7c4))
* added Braze dedup support for mobile SDKs ([#242](https://github.com/rudderlabs/rudder-config-schema/issues/242)) ([1912792](https://github.com/rudderlabs/rudder-config-schema/commit/1912792a39dd869ee329d38c0cc938b95d508971))
* added IAM role based configurations for warehouse destinations ([#198](https://github.com/rudderlabs/rudder-config-schema/issues/198)) ([19220d2](https://github.com/rudderlabs/rudder-config-schema/commit/19220d251434821f29712a89f1f7b5800e09f06f))
* added profileId in dest config campaign manager ([#130](https://github.com/rudderlabs/rudder-config-schema/issues/130)) ([f9e641e](https://github.com/rudderlabs/rudder-config-schema/commit/f9e641e7597c3138ab72f39a088ca1f5aee03007))
* added role parameter to snowflake RETL ([f10bb88](https://github.com/rudderlabs/rudder-config-schema/commit/f10bb8882abcce10a1c26a0f9b5a9bbf1d836b91))
* added singer-freshdesk ([8958966](https://github.com/rudderlabs/rudder-config-schema/commit/89589660fdd3824f655133442e4a9978929d1dc6))
* added singer-freshdesk ([a2fbad6](https://github.com/rudderlabs/rudder-config-schema/commit/a2fbad63a7ab5ba7760eb18738bbc08985133c6b))
* **algolia:** configure cdk v2 threshold ([#70](https://github.com/rudderlabs/rudder-config-schema/issues/70)) ([b964439](https://github.com/rudderlabs/rudder-config-schema/commit/b964439db84bbd6008245ecd15518df030df0e3c))
* allow usage of OneTrust category ids or names ([#237](https://github.com/rudderlabs/rudder-config-schema/issues/237)) ([4892d4e](https://github.com/rudderlabs/rudder-config-schema/commit/4892d4eee308b8fdb8bad8bb062b01f37b1ad8b9))
* **braze:** braze logs feat ([#251](https://github.com/rudderlabs/rudder-config-schema/issues/251)) ([5758d23](https://github.com/rudderlabs/rudder-config-schema/commit/5758d2343fd2abe0eb1c63fdfe633c495ff5b51d))
* **braze:** braze logs feat ([#254](https://github.com/rudderlabs/rudder-config-schema/issues/254)) ([7e8cc34](https://github.com/rudderlabs/rudder-config-schema/commit/7e8cc349640e835d05e9eb383fd4e95c13e1d7e0))
* **braze:** braze logs flag ([#252](https://github.com/rudderlabs/rudder-config-schema/issues/252)) ([c2f8017](https://github.com/rudderlabs/rudder-config-schema/commit/c2f80170113a9f91d9789903fdee7ed7335068b5))
* **braze:** make logs visibility configurable braze ([#240](https://github.com/rudderlabs/rudder-config-schema/issues/240)) ([c052a6d](https://github.com/rudderlabs/rudder-config-schema/commit/c052a6d885eb8f773596900fcbf43b61c270271b))
* **dcm floodlight:** add iframe support ([#61](https://github.com/rudderlabs/rudder-config-schema/issues/61)) ([e1804c0](https://github.com/rudderlabs/rudder-config-schema/commit/e1804c0dcc28fbf1a6db4a37cb8e17a627bb37fa))
* **dcm floodlight:** add iframe support ([#80](https://github.com/rudderlabs/rudder-config-schema/issues/80)) ([559fbaa](https://github.com/rudderlabs/rudder-config-schema/commit/559fbaaa273c080bf227bbb1333cdaa524255b53))
* deploying singer freshdesk ([7aac54c](https://github.com/rudderlabs/rudder-config-schema/commit/7aac54caf4f5def3f9be4e477cffaf0359070407))
* **destination:** onboard awin integration ([#140](https://github.com/rudderlabs/rudder-config-schema/issues/140)) ([a58f507](https://github.com/rudderlabs/rudder-config-schema/commit/a58f507ab51ae812ac0a9751594c6c2ad40ddeec))
* **destination:** onboard discord ([#227](https://github.com/rudderlabs/rudder-config-schema/issues/227)) ([7407f26](https://github.com/rudderlabs/rudder-config-schema/commit/7407f264da59e1a45ad1a53eac83637bc9b0b68b))
* **destination:** onboard persistIq ([#164](https://github.com/rudderlabs/rudder-config-schema/issues/164)) ([0619326](https://github.com/rudderlabs/rudder-config-schema/commit/06193265ed48e91aed2996431e57c14071426902))
* **destination:** onboard pipedream ([#223](https://github.com/rudderlabs/rudder-config-schema/issues/223)) ([46e612c](https://github.com/rudderlabs/rudder-config-schema/commit/46e612c4ee5fe4d3f4ff34c7789f8ea840e9d462))
* **destination:** onboard pipedream as event stream source ([#208](https://github.com/rudderlabs/rudder-config-schema/issues/208)) ([c044f40](https://github.com/rudderlabs/rudder-config-schema/commit/c044f40de05484ee532f9ee76630988a97712724))
* **destination:** onboard satismeter destination and source ([#156](https://github.com/rudderlabs/rudder-config-schema/issues/156)) ([c90d9e7](https://github.com/rudderlabs/rudder-config-schema/commit/c90d9e7e803b05a68f92fff9b584301e79e253c9))
* **destinations:** support for dedup key in Braze ([#120](https://github.com/rudderlabs/rudder-config-schema/issues/120)) ([b4d058f](https://github.com/rudderlabs/rudder-config-schema/commit/b4d058f74412f68a119b39b2019712c2ce2b1b3c))
* **destination:** support custom mapping with client_id for ga4 destination ([#104](https://github.com/rudderlabs/rudder-config-schema/issues/104)) ([9cc40a0](https://github.com/rudderlabs/rudder-config-schema/commit/9cc40a0d42718cadd7ae37b976cc90068323d3f6))
* enable delete support for ga ([#102](https://github.com/rudderlabs/rudder-config-schema/issues/102)) ([a1842d2](https://github.com/rudderlabs/rudder-config-schema/commit/a1842d2a7ed6ffed6f4923e27a0276d01c349447))
* ga4 config schema changes ([#247](https://github.com/rudderlabs/rudder-config-schema/issues/247)) ([2a962e7](https://github.com/rudderlabs/rudder-config-schema/commit/2a962e792a47957d39b4f627427e384f8853dc43))
* ga4 hybrid mode support ([#119](https://github.com/rudderlabs/rudder-config-schema/issues/119)) ([4f5efaf](https://github.com/rudderlabs/rudder-config-schema/commit/4f5efaf5f9a0a9223f801c85a32e657f00c01177))
* ga4 hybrid mode support ([#196](https://github.com/rudderlabs/rudder-config-schema/issues/196)) ([7ca38f3](https://github.com/rudderlabs/rudder-config-schema/commit/7ca38f3de8f8d0d055557d4e2cac3429c8db2076))
* ga4 hybrid mode support ([#214](https://github.com/rudderlabs/rudder-config-schema/issues/214)) ([7ecbaa5](https://github.com/rudderlabs/rudder-config-schema/commit/7ecbaa57a7beb80ac98f0717ac87e78e3e780f7b))
* google analytics v4 release ([#202](https://github.com/rudderlabs/rudder-config-schema/issues/202)) ([0315e65](https://github.com/rudderlabs/rudder-config-schema/commit/0315e6507e569c4a5ffcc72f1e81bac5766adbcc))
* hide moengage source from prod ([#255](https://github.com/rudderlabs/rudder-config-schema/issues/255)) ([7387bca](https://github.com/rudderlabs/rudder-config-schema/commit/7387bca688d8e80101ddc7ce503eebfbce675b68))
* hotfix 1.0.9 ([#100](https://github.com/rudderlabs/rudder-config-schema/issues/100)) ([fc850e3](https://github.com/rudderlabs/rudder-config-schema/commit/fc850e39d67e135946260c73ec7bfc7eecb0f1ed)), closes [#89](https://github.com/rudderlabs/rudder-config-schema/issues/89)
* hotfix 1.1.1 ([#124](https://github.com/rudderlabs/rudder-config-schema/issues/124)) ([3273a16](https://github.com/rudderlabs/rudder-config-schema/commit/3273a16a125d4f2ed5b743e6eddfb4ce25daddde)), closes [#123](https://github.com/rudderlabs/rudder-config-schema/issues/123)
* impact radius - onbaord impact radius ([#225](https://github.com/rudderlabs/rudder-config-schema/issues/225)) ([72dfb30](https://github.com/rudderlabs/rudder-config-schema/commit/72dfb30e5ff90ab3cb51530e6cfed359806c1c7c))
* **integration:** Adobe Analytics - add schema validations ([#142](https://github.com/rudderlabs/rudder-config-schema/issues/142)) ([2a3b221](https://github.com/rudderlabs/rudder-config-schema/commit/2a3b22132c1e53c380f18356caf3f8128f47bfa8))
* **integration:** Adobe Analytics - fix schema validations ([#144](https://github.com/rudderlabs/rudder-config-schema/issues/144)) ([5f5135c](https://github.com/rudderlabs/rudder-config-schema/commit/5f5135cf6117636a71b7b8b32bab5a005d5b9d34))
* **integration:** adobe_analytics-remove supportedsourcevalidation ([#190](https://github.com/rudderlabs/rudder-config-schema/issues/190)) ([9cc2e42](https://github.com/rudderlabs/rudder-config-schema/commit/9cc2e42172b298e55d055c84e3ca0ebeba488243))
* **integration:** Iterable - useNativeSDK set to checkbox ([efac387](https://github.com/rudderlabs/rudder-config-schema/commit/efac3877ee4b6727a75125c584c13d92d7f644fa))
* **integration:** Marketo UI label updates ([#105](https://github.com/rudderlabs/rudder-config-schema/issues/105)) ([ae462f4](https://github.com/rudderlabs/rudder-config-schema/commit/ae462f484cc14805dcce7289d90a95ba51f9588e))
* **integrations:** update primary email for zendesk ([#151](https://github.com/rudderlabs/rudder-config-schema/issues/151)) ([d19913d](https://github.com/rudderlabs/rudder-config-schema/commit/d19913dff3530b8d106a83f18010bc92af705d96))
* **Integration:** support for track call ([#29](https://github.com/rudderlabs/rudder-config-schema/issues/29)) ([f703e6d](https://github.com/rudderlabs/rudder-config-schema/commit/f703e6dc66813bf86117cde8649e058f38dc47df))
* **mailjet:** onboarding mailjet destination ([#31](https://github.com/rudderlabs/rudder-config-schema/issues/31)) ([f718663](https://github.com/rudderlabs/rudder-config-schema/commit/f7186635062ea8e4be5bd60435e5298898788ccc))
* **new integration:** iterable-web-device-mode ([#28](https://github.com/rudderlabs/rudder-config-schema/issues/28)) ([8b4e57e](https://github.com/rudderlabs/rudder-config-schema/commit/8b4e57ee1e5fdac733e72c7a4ac7112b2e0fd7f2))
* **new integration:** onboard TikTok_Ads_Offline_Events destination ([#241](https://github.com/rudderlabs/rudder-config-schema/issues/241)) ([ef329cc](https://github.com/rudderlabs/rudder-config-schema/commit/ef329cc2195cd77552bc138b5f480757704c4782))
* **new integration:** onboarding qualaroo device mode destination ([#78](https://github.com/rudderlabs/rudder-config-schema/issues/78)) ([d7add66](https://github.com/rudderlabs/rudder-config-schema/commit/d7add6636ad8c878decc2549a73599d51bfb3bf1))
* **new integration:** onboarding sendinblue destination ([#181](https://github.com/rudderlabs/rudder-config-schema/issues/181)) ([474c722](https://github.com/rudderlabs/rudder-config-schema/commit/474c72200203eb897fb9b535244e2e50e0870711))
* onboard moengage source ([#224](https://github.com/rudderlabs/rudder-config-schema/issues/224)) ([a5f1944](https://github.com/rudderlabs/rudder-config-schema/commit/a5f194409a05a7ada90d5c5dd37596954ee71df8))
* onboard olark source ([#166](https://github.com/rudderlabs/rudder-config-schema/issues/166)) ([9f6c31d](https://github.com/rudderlabs/rudder-config-schema/commit/9f6c31d55c3ed3f4b20a700c109fd21317fca6ad))
* onboard olark web device mode ([#179](https://github.com/rudderlabs/rudder-config-schema/issues/179)) ([f134c88](https://github.com/rudderlabs/rudder-config-schema/commit/f134c88be25c505b16d9232eb73f99e19bfaca79))
* onboard pagerduty destination ([#231](https://github.com/rudderlabs/rudder-config-schema/issues/231)) ([af545d1](https://github.com/rudderlabs/rudder-config-schema/commit/af545d1eb181c5d17a981af1d1c91775bf9707c7))
* onboard pagerduty source ([#220](https://github.com/rudderlabs/rudder-config-schema/issues/220)) ([cfdacbd](https://github.com/rudderlabs/rudder-config-schema/commit/cfdacbd988ca64048fdabf6d9521c19cad7ead86))
* onboarding marketo static list destination ([#103](https://github.com/rudderlabs/rudder-config-schema/issues/103)) ([be6c0ab](https://github.com/rudderlabs/rudder-config-schema/commit/be6c0ab558fca8af6670f675b4ac0e7442c8de92))
* onboarding microsoft clarity ([#132](https://github.com/rudderlabs/rudder-config-schema/issues/132)) ([614f3a3](https://github.com/rudderlabs/rudder-config-schema/commit/614f3a33fefb4ce1f1fb93c1b7a118e583c330b9))
* onboarding multi topic support configs for kafka destination ([#115](https://github.com/rudderlabs/rudder-config-schema/issues/115)) ([2a32d02](https://github.com/rudderlabs/rudder-config-schema/commit/2a32d02b8e603c714edf845188ed8d800892e298))
* **Podsights:** onboarding new destination ([#63](https://github.com/rudderlabs/rudder-config-schema/issues/63)) ([1f13d94](https://github.com/rudderlabs/rudder-config-schema/commit/1f13d94e004d442f40547dd2104b6f54acc2792e))
* release v1.0.2 ([a3605a4](https://github.com/rudderlabs/rudder-config-schema/commit/a3605a4f377cbc6a6b32c06cf53fd60026e82cbf))
* release version1.0.3 ([8b71983](https://github.com/rudderlabs/rudder-config-schema/commit/8b71983bb9e91571e50b2bd92dec3f830d676474))
* release version1.0.4 ([c783ee6](https://github.com/rudderlabs/rudder-config-schema/commit/c783ee6f9978356b9b194c5d3fa6b727bb31bf1c))
* removed preRequisiteField for supportDedup property in Braze's ui_config.json ([#244](https://github.com/rudderlabs/rudder-config-schema/issues/244)) ([3a8f28a](https://github.com/rudderlabs/rudder-config-schema/commit/3a8f28aa118cd3466cbdebac9a8410eb142b2bcb))
* revert ga4 hybrid mode ([#261](https://github.com/rudderlabs/rudder-config-schema/issues/261)) ([e332c9b](https://github.com/rudderlabs/rudder-config-schema/commit/e332c9b791301fb9322e71a3bcd7d316449e8972))
* **s3-source:** added configuration for validation and cross account roles ([#162](https://github.com/rudderlabs/rudder-config-schema/issues/162)) ([0214723](https://github.com/rudderlabs/rudder-config-schema/commit/02147232546647b20ece0c5cf542222cbe3c9f80))
* sendgrid idetify and user deletion support ([#112](https://github.com/rudderlabs/rudder-config-schema/issues/112)) ([78d2f0d](https://github.com/rudderlabs/rudder-config-schema/commit/78d2f0d0cc1b84098341eb7938a3ae0566e67855))
* sendgrid idetify and user deletion support ([#127](https://github.com/rudderlabs/rudder-config-schema/issues/127)) ([ffb10c1](https://github.com/rudderlabs/rudder-config-schema/commit/ffb10c148bebe347822cc9948d0a26fe65ea6db4))
* subscription support in braze ([#175](https://github.com/rudderlabs/rudder-config-schema/issues/175)) ([b744a3c](https://github.com/rudderlabs/rudder-config-schema/commit/b744a3ce71d446195ebbd72f53ba3ba4d34248b2))
* support nested array ops braze ([#215](https://github.com/rudderlabs/rudder-config-schema/issues/215)) ([b7d592d](https://github.com/rudderlabs/rudder-config-schema/commit/b7d592d5f34455cdc22b957b45eaf53e98d0fb0f))
* update config for bing ads source release ([#217](https://github.com/rudderlabs/rudder-config-schema/issues/217)) ([d0884fa](https://github.com/rudderlabs/rudder-config-schema/commit/d0884fad309fdaf43a62dc7df06e3abaf7f9a4b5))
* update footernote in bigquery ([#189](https://github.com/rudderlabs/rudder-config-schema/issues/189)) ([b0af34c](https://github.com/rudderlabs/rudder-config-schema/commit/b0af34cbfa71ae0cac30406d9e6100e391ec0bd1))


### Bug Fixes

* add coming soon and remove from audience ([#139](https://github.com/rudderlabs/rudder-config-schema/issues/139)) ([d9d9a26](https://github.com/rudderlabs/rudder-config-schema/commit/d9d9a2632dd858bd1507c452613ce0d14a400842))
* add coming soon and remove from audience ([#143](https://github.com/rudderlabs/rudder-config-schema/issues/143)) ([638a957](https://github.com/rudderlabs/rudder-config-schema/commit/638a957f1d73f4a6862c3544857dd59914973663))
* add TestCase and update config for Podsights ([#92](https://github.com/rudderlabs/rudder-config-schema/issues/92)) ([4375261](https://github.com/rudderlabs/rudder-config-schema/commit/43752611be9ed2080085cffeb70e81eb91e71ab7))
* added onetrustCookieCategories in destinations schema ([#163](https://github.com/rudderlabs/rudder-config-schema/issues/163)) ([29daf01](https://github.com/rudderlabs/rudder-config-schema/commit/29daf014be7d8a7a04cce5b3858b10500a23ca63))
* braze update supportDedup key and footernote ([#176](https://github.com/rudderlabs/rudder-config-schema/issues/176)) ([95421be](https://github.com/rudderlabs/rudder-config-schema/commit/95421bef953df2f9262fb4e0380ec22656d3c757))
* content_type is customised for facebook offline conversions ([#57](https://github.com/rudderlabs/rudder-config-schema/issues/57)) ([b37c7e2](https://github.com/rudderlabs/rudder-config-schema/commit/b37c7e2c1e88f6d16b8a2dbd7b469e3dc910b44a))
* facebook_offline_conversions access token length issue ([#133](https://github.com/rudderlabs/rudder-config-schema/issues/133)) ([b9cc76e](https://github.com/rudderlabs/rudder-config-schema/commit/b9cc76ee522aa2bd02e6fd077c24c7873a68fed8))
* fix impact radius regex ([#258](https://github.com/rudderlabs/rudder-config-schema/issues/258)) ([8981b1b](https://github.com/rudderlabs/rudder-config-schema/commit/8981b1bf498a7cacf3c8255b361c6b6bc7f18320))
* fixed schema validation ([41536f4](https://github.com/rudderlabs/rudder-config-schema/commit/41536f4f08659474ec1eb128b8b47f534de9bfd0))
* footer note update on Podsights ([#98](https://github.com/rudderlabs/rudder-config-schema/issues/98)) ([cf4404e](https://github.com/rudderlabs/rudder-config-schema/commit/cf4404eb5498808bafa67473a2a24d8212b1c1b3))
* Footernode updated for Engage ([15526b7](https://github.com/rudderlabs/rudder-config-schema/commit/15526b79231bcaa7932559b699ab1fc33c1523a8))
* freshdesk spec file cleanup ([3bf07c3](https://github.com/rudderlabs/rudder-config-schema/commit/3bf07c3581ff5a4d0919cf1c0d5783e782c543f1))
* google-ads source config ([#169](https://github.com/rudderlabs/rudder-config-schema/issues/169)) ([a3c559c](https://github.com/rudderlabs/rudder-config-schema/commit/a3c559c16528e4feecb6a5ff4f614a2996a433f3))
* hubspot token hotfix ([e8f2b4c](https://github.com/rudderlabs/rudder-config-schema/commit/e8f2b4cee7be581a8ba53c85eebebb9fe8827a95))
* **integration:** adobe analytics - update regex for video events mapping to allow specific values ([#171](https://github.com/rudderlabs/rudder-config-schema/issues/171)) ([3133a4e](https://github.com/rudderlabs/rudder-config-schema/commit/3133a4e8dfc9687d80212aed6c0cd84ce1fe7fd9))
* marketo static list: removing preview tag ([#188](https://github.com/rudderlabs/rudder-config-schema/issues/188)) ([25983ef](https://github.com/rudderlabs/rudder-config-schema/commit/25983efbfa8f95f6ef3963963f6098f7e6f197ff))
* move files to new directory structure ([#257](https://github.com/rudderlabs/rudder-config-schema/issues/257)) ([e3a7ade](https://github.com/rudderlabs/rudder-config-schema/commit/e3a7aded5ea60af10c66ec3048a0890e94282c37))
* **qualaroo:** remove eventsList schema ([#87](https://github.com/rudderlabs/rudder-config-schema/issues/87)) ([9511a13](https://github.com/rudderlabs/rudder-config-schema/commit/9511a132d1e43f7a712fb5f75d411387ebca9cf5))
* remove iam role support ([e725fee](https://github.com/rudderlabs/rudder-config-schema/commit/e725fee95de7597e4b4075560af7bb9734e8fc1c))
* remove iam role support ([5032df2](https://github.com/rudderlabs/rudder-config-schema/commit/5032df2a2ea954902c934b0dbf0c8e1c24a3232a))
* removes oauth role from singer gsc ([#67](https://github.com/rudderlabs/rudder-config-schema/issues/67)) ([d73e610](https://github.com/rudderlabs/rudder-config-schema/commit/d73e6100881820733848210b79fe01a18e2e1b07))
* removes oauthrole for google sheets ([#117](https://github.com/rudderlabs/rudder-config-schema/issues/117)) ([1a56973](https://github.com/rudderlabs/rudder-config-schema/commit/1a5697392933d317e8e78b8bd4b69e300f6b9ba3))
* removing preview tag ([#167](https://github.com/rudderlabs/rudder-config-schema/issues/167)) ([ffb79ba](https://github.com/rudderlabs/rudder-config-schema/commit/ffb79ba1af2e495a421cdbaff6d316ce58a63722))
* rename files to the latest format ([efecaf7](https://github.com/rudderlabs/rudder-config-schema/commit/efecaf7652d828beaa90c6360362a43fd6a4bf30))
* resolve conflicts with master ([#107](https://github.com/rudderlabs/rudder-config-schema/issues/107)) ([fef97a8](https://github.com/rudderlabs/rudder-config-schema/commit/fef97a8560f6aaf1cc6daa3c9147d1d1ede5ddbd)), closes [#80](https://github.com/rudderlabs/rudder-config-schema/issues/80) [#100](https://github.com/rudderlabs/rudder-config-schema/issues/100) [#89](https://github.com/rudderlabs/rudder-config-schema/issues/89)
* revert bq changes ([#270](https://github.com/rudderlabs/rudder-config-schema/issues/270)) ([7775865](https://github.com/rudderlabs/rudder-config-schema/commit/77758655d8ac27d090a36fb2f316e3814bff5ac7))
* revert personalize config changed to remove iam role ([#122](https://github.com/rudderlabs/rudder-config-schema/issues/122)) ([6f66035](https://github.com/rudderlabs/rudder-config-schema/commit/6f6603582947d62253e2ffbc74719222ddbd8216))
* **satismeter:** set hidden to false ([#207](https://github.com/rudderlabs/rudder-config-schema/issues/207)) ([c4f6723](https://github.com/rudderlabs/rudder-config-schema/commit/c4f6723ed1e3e44663fe7c7a8e119a65d7f0f6b4))
* sendinblue regex ([#269](https://github.com/rudderlabs/rudder-config-schema/issues/269)) ([424ff9c](https://github.com/rudderlabs/rudder-config-schema/commit/424ff9c52e4342a14b94a236c66a3aee97cbc83f))
* **sendinblue:** schema ([#262](https://github.com/rudderlabs/rudder-config-schema/issues/262)) ([00bec4a](https://github.com/rudderlabs/rudder-config-schema/commit/00bec4a72bf15d90658a9d3ba41a745a2ca4cab0))
* **sendinblue:** schema ([#263](https://github.com/rudderlabs/rudder-config-schema/issues/263)) ([5888a95](https://github.com/rudderlabs/rudder-config-schema/commit/5888a95d570a50556e82e15894d4fac1dd1bf744))
* set preview to true (satismeter, axeptio, microsoft_clarity) ([#206](https://github.com/rudderlabs/rudder-config-schema/issues/206)) ([625d76f](https://github.com/rudderlabs/rudder-config-schema/commit/625d76fbd8508a387f5959e2af578a306481363a))
* singer salesforce new version ([#89](https://github.com/rudderlabs/rudder-config-schema/issues/89)) ([761ba3d](https://github.com/rudderlabs/rudder-config-schema/commit/761ba3dfa4207521ce6abca34c3820787784925c))
* supportedSourcesValidation in dbconfig ([#174](https://github.com/rudderlabs/rudder-config-schema/issues/174)) ([2112936](https://github.com/rudderlabs/rudder-config-schema/commit/2112936894e65b8c723b24641e1b4e7bb9291857))
* typo introduced while hiding facebook ads ([#238](https://github.com/rudderlabs/rudder-config-schema/issues/238)) ([1c5d860](https://github.com/rudderlabs/rudder-config-schema/commit/1c5d860d9fecb72a8ebd74ad68eb556f49db91ab))
* typo introduced while hiding facebook ads ([#238](https://github.com/rudderlabs/rudder-config-schema/issues/238)) ([2b63885](https://github.com/rudderlabs/rudder-config-schema/commit/2b63885619aace90910ac6c748c2e62cce236837))
* update google sheets image ([#194](https://github.com/rudderlabs/rudder-config-schema/issues/194)) ([3057183](https://github.com/rudderlabs/rudder-config-schema/commit/30571838340d13e64c5d7a28073321150f5a3a17))
* update singer_hubspot image ([68000da](https://github.com/rudderlabs/rudder-config-schema/commit/68000da2fed52f065ab938b75f308575cc51dbf9))
* updated factorsAI configs ([c586f5b](https://github.com/rudderlabs/rudder-config-schema/commit/c586f5b99db1738f746ada41d193589f09e7ecf6))
* updated flutter device mode support for destinations ADJ, AM, AppCenter, Braze, Firebase, Leanplum ([65bd102](https://github.com/rudderlabs/rudder-config-schema/commit/65bd102752a9a9bb93b0f8592125168c23ef0ec9))
* Webhook category added ([#81](https://github.com/rudderlabs/rudder-config-schema/issues/81)) ([0239729](https://github.com/rudderlabs/rudder-config-schema/commit/023972953dee246a6b60ecc2c3220bf8b94c45c1))
