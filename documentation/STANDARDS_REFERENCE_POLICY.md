# Standards Reference Policy — DesignCalculators.co.in

**Effective Date:** 2026-12-20
**Register Location:** [`data/standards-register.json`](../data/standards-register.json)

## 1. Purpose
This policy governs how engineering standards, codes, and technical methodologies are cited, verified, and presented across DesignCalculators.co.in.

## 2. Mandatory Citation Rules
1. **Descriptive Identification Only:** Standards designations (e.g., `IEC 60364`, `IEEE 1584`, `IEEE 485`, `NFPA 70E`, `ASME BPVC Section VIII`, `ASME B31.3`, `API Standard 520`, `API Standard 521`, `ISO 5167`) are used strictly for factual bibliographic identification and technical context.
2. **No Inferred Currency or Edition Fabrication:** Never invent missing edition years. Do not mark an edition as `Current` unless it has been verified directly against the official publisher catalogue. Unverified references must remain marked `Unverified`.
3. **No Reproduced Protected Content:** Never copy standard PDFs, verbatim definitions, paragraphs, tables, figures, charts, or proprietary lookup coefficients without documented written permission from the publisher.
4. **No Unsupported Compliance Claims:** Never describe any calculator as *"certified"*, *"approved"*, *"fully compliant"*, *"meets all requirements"*, or *"official software"*. Always use qualified language:
   - `"Technical reference: [Designation & Title]."`
   - `"Calculation method: preliminary calculation developed with reference to the applicable engineering methodology."`
   - `"Applicable standard and edition: subject to verification against the current licensed publication."`
5. **Clause Pointers:** Use clause numbers solely as bibliographic pointers when verified and relevant; never reproduce clause wording.

## 3. Standard Reference Presentation Template (Mandatory for Calculators)
Each calculator's reference section must follow this structured format:

```markdown
### Technical References
- **Reference:** [verified standard designation and title]
- **Edition:** [verified edition, or "Unverified — verify against current licensed publication"]
- **Application:** [original description of how the reference relates to this calculator]
- **Reference verified on:** [actual verification date, or "Pending publisher catalogue verification"]
- **Official publisher:** [link to official catalogue listing]
```
