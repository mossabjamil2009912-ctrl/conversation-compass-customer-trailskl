# Black text in the red header row of the quote table

In the quote table, the header row (red background) currently uses white text. Change that text to black and keep the red background.

## Technical details
- `src/components/QuoteBuilder.tsx` line 316: in `.qt .items th`, change `color:#fff` to `color:#000`.
- The same style is used for the on-screen quote, the PDF (`quotePdfBase64`), print, and the quote inside «ملف المنظومة», so this one change covers all of them.
