# Website release profile

Use the [local candidate guide](../contributing/releases.md) and
[static-site declaration](../../.egohygiene/release.json) before changing
version or delivery behavior. The website follows the
[Aether contract](https://github.com/egohygiene/aether/blob/8a2a3d08f3aa9da3847bd5277843506ab855192e/library/organization/specs/release/repository-release.spec.md)
and [Hygiene baseline](https://github.com/egohygiene/hygiene/blob/28f9d6c7519d820644572634ba4476614f418d83/catalog/repository-release-policy.json).

## Rollback

The hosting owner must separately authorize redeploying the previous verified
artifact. Record its digest, provider revision, URL and deep-link checks under
#89. Preserve tags and existing assets. Correct source with a reviewed successor.
