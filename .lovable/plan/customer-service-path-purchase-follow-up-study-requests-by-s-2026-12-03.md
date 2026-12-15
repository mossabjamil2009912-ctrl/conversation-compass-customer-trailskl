# Customer service path: purchase follow-up, study requests by SMS, and customer quotes in sales

Applies only to the customer path (the /customer link and «خدمة العملاء» in services). User mode and admin stay as they are.

## 1. On the customer's results screen
- Remove the «ملف المنظومة» button.
- Stop asking for the phone number up front, and stop sending the system file automatically.
- Buttons shown: دراسة PVsyst · مخطط SLD · دراسة الجدوى الاقتصادية · **متابعة الشراء** (new).

## 2. Requesting a study or diagram
- Tapping a study or the diagram opens a small window with a phone field (filled in automatically when the customer came from the WhatsApp bot) and a «إرسال الطلب» button.
- After sending, the same message as now appears: «شكراً لثقتكم بأكتس. يقوم مهندس أكتس الآن بإعداد الدراسة الخاصة بمنظومتكم، وسيتم إرسالها إليكم برسالة نصية (SMS) خلال 3 دقائق تقريباً.» (the time changes from 5 to 3 minutes).
- The chosen file is prepared on the customer's phone straight away with the default settings (PVsyst: south, 15°), then saved.
- After 3 minutes the customer gets a text message with a link to **that file only**, using the same short link that already works today.

## 3. «متابعة الشراء» (same steps as the bot)
Steps, one after another, with the bot's wording:
1. Name for the invoice
2. Payment method (the bot's three options)
3. Network name or wallet name when that option is picked
4. Phone number
5. Order confirmation: the order goes into «الطلبات» in the CRM, linked to the quote.

## 4. Entering the name before the quote
- In the customer path, tapping «عرض سعر» first asks for the customer's name; the quote opens only after a name is entered, and the name is printed on the quote.

## 5. New «خدمة العملاء» button in «المبيعات والتسويق»
- Shows the names of everyone who made a quote through the customer path, with how many quotes each made.
- Tapping a name shows that person's quotes, each one openable as a PDF.

## Technical details
- `UserReports` customerMode: drop systemFile button and auto SMS (`smsPhone` effect) for customers; `QuoteBuilder` customerMode skips `PhoneGate`.
- New `study_sms.kind` (`pvsyst|sld|feas`) and `send_after` columns. The client builds the single PDF and uploads it with `prepareStudySms`; the SMS is sent by a scheduled route `/api/public/jobs/study-sms` (runs every minute, managed schedule with `authenticateCronRequest`) that sends rows whose `send_after` has passed. It reuses the existing link helper and one-segment rule.
- Purchase follow-up: `createCustomerOrder` server function (requires a customer session) inserts into `orders` with name, payment method/details, phone, quote id; step texts come from the bot keys in `BUY_TREE`.
- Customer quotes are already tagged with `quotes.created_via='customer'`; new `listCustomerQuotes` (guarded by the dashboard password) groups them by customer name/phone. The name gate sets `cust.name` before the builder shows.
- `sectionViews('sales')` adds a `customers` view; update the crm-sections test, and add tests for the send-after timing and the grouping.
