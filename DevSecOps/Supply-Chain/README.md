# Supply Chain Security

SBOM generation, artifact signing, and provenance attestation.

## SBOM with Syft

```bash
syft packages dir:. -o cyclonedx-json > sbom.json
```

## Sign container with Cosign (keyless OIDC)

```bash
cosign sign --yes myregistry.io/app:v1.2.3
```

## SLSA levels

Track build provenance: who built, from what commit, on what platform.

## References

- SLSA — https://slsa.dev/
- in-toto — https://in-toto.io/
