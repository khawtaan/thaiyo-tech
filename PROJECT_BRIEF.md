# ThaiYo Craft Sato — Project Brief

## Project purpose

Create a premium brand website for **ThaiYo Craft Sato**, a Thai rice-based alcoholic beverage. The website should introduce the brand clearly, respect Thai alcohol advertising and access restrictions, and provide a foundation for a polished product showcase once final imagery and product information are available.

This document is an initial product and implementation brief. Final claims, disclaimer language, age requirements, and publishing behavior must be reviewed by the project owner and qualified Thai legal counsel before launch.

## Goals

- Establish a premium, Thai-inspired digital presence for ThaiYo Craft Sato.
- Prevent underage visitors from accessing alcohol-related website content.
- Present the required disclaimer and policy information in Thai and English.
- Build the first release on a Vercel-friendly web stack.
- Keep the content and visual system flexible until final product photography and copy are provided.

## Proposed tech stack

- **Framework:** Next.js with the App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS, with design tokens for brand colors, typography, spacing, and motion
- **Hosting and deployment:** Vercel
- **Source control and CI:** Git repository with Vercel preview deployments for pull requests
- **Content:** Versioned local content for Phase 1; add a headless CMS only if the product team needs non-developer content editing in a later phase
- **Images:** Next.js Image optimization with licensed, compressed assets
- **Analytics:** Privacy-conscious analytics only after consent and legal review
- **Testing:** Type checking, linting, unit tests for age-gate logic, and browser tests for the visitor flow

### Vercel requirements

- Use a Next.js project that can deploy without a custom server.
- Store secrets and environment-specific values in Vercel Environment Variables.
- Use Preview, Development, and Production environments.
- Keep the Phase 1 pages statically renderable where possible for speed and reliability.
- Use Vercel’s image handling and caching rather than a custom image server.
- Configure a custom domain, HTTPS, redirects, security headers, and an appropriate `robots.txt`/sitemap strategy before production launch.

## Visitor and compliance principles

The website is for adults of legal drinking age only. It must not encourage excessive drinking, target minors, make unverified health or performance claims, or present alcohol consumption as necessary for social or personal success.

The exact wording and interaction must be validated against current Thai law and any applicable platform, advertising, and distribution requirements. The site should provide a clear route to the full disclaimer and policy page, including a contact or ownership reference supplied by the project owner.

## Phase 1 — Landing page and age gate

### Objective

Create the first page visitors see. It should establish the ThaiYo tone while blocking alcohol-related content until the visitor confirms their age.

### Required behavior

1. Show an age-verification screen before the visitor can continue.
2. Require the visitor to enter their birth year in both:
   - English/Gregorian year (ค.ศ.)
   - Thai/Buddhist year (พ.ศ.)
3. Validate that both values are numeric, plausible, and correspond to one another using the Buddhist Era conversion (`พ.ศ. = ค.ศ. + 543`).
4. Validate the visitor’s age against the legally confirmed threshold for the target audience and current Thai requirements. Do not hard-code a legal threshold until it has been approved.
5. Provide a clear failure state for incomplete, inconsistent, or underage entries.
6. Provide a clear link to a separate disclaimer and policy page.
7. Do not expose the product showcase or alcohol-related marketing content before successful verification.
8. Make the flow usable with keyboard navigation, screen readers, mobile layouts, and Thai/English text.

### Suggested landing-page content

- ThaiYo Craft Sato logo or temporary wordmark
- Short premium brand statement
- Age-verification form
- Thai and English labels for both year fields
- Clear explanation of why age verification is required
- Link to `Disclaimer & Policy`
- Responsible-consumption message, subject to legal approval

### Age-gate implementation notes

- Treat the age gate as an access-control user experience, not as a legal substitute for compliance.
- Avoid storing date of birth unless there is a documented reason and approved privacy notice.
- If a verification cookie or local storage flag is used, document its duration and behavior in the privacy policy.
- Do not rely on client-side validation alone; protect gated routes and content at the application level as appropriate.
- Provide a safe default when JavaScript is unavailable or validation fails.

### Disclaimer and policy page

Create a separate `/disclaimer` page containing the following Thai source content from `info/disclaimer.txt`. This is the content baseline for implementation and must be reviewed and approved by the project owner and qualified Thai legal counsel before production release.

#### ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์

เว็บไซต์นี้ดำเนินการโดย ThaiYo (ซึ่งต่อไปนี้จะเรียกว่า "บริษัท") การใช้งานเว็บไซต์นี้ถือว่าท่านตกลงที่จะปฏิบัติตามข้อกำหนดการใช้งาน เงื่อนไข และประกาศต่างๆ ที่ระบุไว้ในเว็บไซต์นี้แล้ว

#### 1. ลิขสิทธิ์และการใช้ข้อมูล

ข้อมูลและเนื้อหาทั้งหมดที่ปรากฏบนเว็บไซต์นี้เป็นลิขสิทธิ์และทรัพย์สินทางปัญญาของบริษัทแต่เพียงผู้เดียว และได้รับความคุ้มครองตามกฎหมาย ท่านสามารถเข้าเยี่ยมชม คัดลอก ดาวน์โหลด หรือสั่งพิมพ์ข้อมูลในเว็บไซต์นี้เพื่อการใช้งานส่วนบุคคล หรือเพื่อการศึกษาเท่านั้น โดยต้องไม่นำไปใช้เพื่อผลประโยชน์ในเชิงพาณิชย์ ดัดแปลง หรือนำไปใช้งานอื่นๆ ในรูปแบบสื่อสิ่งพิมพ์ สื่อวีดีทัศน์ และเว็บไซต์ ไม่ว่าในรูปแบบใดๆ รวมถึงห้ามใช้ข้อมูลในเว็บไซต์นี้ในลักษณะที่เป็นการแข่งขันกับบริษัท

ท่านตกลงที่จะไม่รบกวนหรือพยายามรบกวนการทำงานของเว็บไซต์ไม่ว่าด้วยวิธีการใดๆ บริษัทสงวนสิทธิ์ที่จะจำกัดหรือระงับการใช้งานของท่านในเวลาใดๆ ไม่ว่าทั้งหมดหรือบางส่วน โดยไม่ต้องแจ้งให้ทราบล่วงหน้า ทั้งนี้การระงับการใช้งานไม่ถือเป็นการสละสิทธิ์หรือมาตรการใดๆ ที่บริษัทมีอยู่ตามกฎหมาย

ข้อมูลบนเว็บไซต์นี้เป็นเพียงข้อมูลทั่วไป ซึ่งอาจไม่ถูกต้อง ไม่สมบูรณ์ หรือไม่ตรงตามข้อเท็จจริงที่เป็นอยู่ในปัจจุบัน บริษัทขอสงวนสิทธิ์ในการปรับปรุงเปลี่ยนแปลงข้อมูลที่ปรากฏในเว็บไซต์ได้ตลอดเวลา โดยไม่ต้องแจ้งให้ทราบล่วงหน้า

#### 2. การเชื่อมต่อเว็บไซต์อื่นๆ

เว็บไซต์นี้อาจมีการเชื่อมโยงไปยังเว็บไซต์ของบุคคลที่สาม ท่านควรตรวจสอบข้อกำหนดการใช้งานและระมัดระวังในการใช้งานเว็บไซต์นั้นๆ บริษัทไม่มีส่วนรับผิดชอบต่อข้อความและเนื้อหาใดๆ ที่สร้างขึ้นและเผยแพร่โดยบุคคลที่สามเหล่านั้น และการเชื่อมข้อมูลกับเว็บไซต์อื่นๆ ไม่อาจถือโดยนัยได้ว่าบริษัทรับรองเว็บไซต์หรือข้อมูลที่กล่าวถึงในเว็บไซต์เหล่านั้น

#### 3. การจำหน่ายผลิตภัณฑ์และการให้บริการ

ผลิตภัณฑ์และบริการที่แสดงบนเว็บไซต์นี้อาจมิได้มีไว้เพื่อให้ซื้อขายภายในประเทศหรือตามท้องถิ่นของท่าน การกล่าวถึงผลิตภัณฑ์และบริการดังกล่าวบนเว็บไซต์มิได้หมายความโดยนัยหรือประกันว่าจะมีการจำหน่ายผลิตภัณฑ์หรือการให้บริการเหล่านี้ในพื้นที่ที่ท่านอาศัยอยู่ ท่านควรตรวจสอบกับผู้แทนประจำท้องถิ่นที่ได้รับมอบอำนาจจากบริษัทเกี่ยวกับการจำหน่ายผลิตภัณฑ์และให้บริการเฉพาะเจาะจงในพื้นที่ของท่าน

#### 4. การรวบรวมและการสงวนข้อมูลส่วนบุคคล

บริษัทอาจเก็บข้อมูลระหว่างที่ท่านใช้เว็บไซต์ตามปกติเพื่อวัตถุประสงค์ในการตรวจสอบการใช้งานและช่วยในการพัฒนาเว็บไซต์นี้ต่อไป โดยการเก็บข้อมูลดังกล่าวจะไม่มีการเก็บข้อมูลส่วนบุคคลที่สามารถระบุถึงตัวผู้ใช้บริการแต่ละคนแต่อย่างใด บริษัทอาจนำข้อมูลส่วนบุคคลไปใช้ตามวัตถุประสงค์ที่ระบุไว้ในนโยบายฉบับนี้ หรือตามวัตถุประสงค์อื่นๆ ที่แจ้งขณะเก็บรวบรวมข้อมูล หรือที่ท่านได้ให้ความยินยอมหลังจากบริษัทเก็บข้อมูลไปแล้ว โดยบริษัทจะเก็บรักษาข้อมูลส่วนตัวของท่านไว้นานเท่าที่จำเป็นเพื่อทำตามวัตถุประสงค์นั้นๆ

#### 5. การเปิดเผยและแบ่งปันข้อมูลส่วนบุคคล

บริษัทจะไม่ขายหรือเปิดเผยข้อมูลส่วนบุคคลของท่านแก่บุคคลภายนอก เว้นแต่การเปิดเผยข้อมูลนั้นเป็นไปตามที่กฎหมายอนุญาต หรือเป็นไปตามที่กฎหมายหรือกระบวนการทางกฎหมายบังคับให้เปิดเผยต่อเจ้าพนักงาน เจ้าหน้าที่รัฐ หรือหน่วยงานที่มีอำนาจตามคำสั่งหรือคำขอที่ชอบด้วยกฎหมาย

บริษัทอาจแบ่งปันข้อมูลส่วนบุคคลของท่านระหว่างบริษัทในเครือ และแบ่งปันข้อมูลส่วนบุคคลให้แก่ผู้ให้บริการที่บริษัทกำหนดเพื่อให้บริการแก่ท่านแทนบริษัท โดยผู้ให้บริการเหล่านี้จะไม่เปิดเผยข้อมูลของท่านเว้นแต่ตามที่กำหนดไว้ข้างต้นหรือเพื่อปฏิบัติตามกฎหมายเท่านั้น ทั้งนี้ บริษัทขอสงวนสิทธิ์ในการโอนข้อมูลส่วนบุคคลหากมีการจำหน่ายหรือโอนย้ายกิจการหรือสินทรัพย์ของบริษัท

#### 6. นโยบายคุกกี้

เว็บไซต์นี้ใช้ "คุกกี้" (Cookies) ซึ่งเป็นไฟล์ข้อความขนาดเล็กที่เว็บไซต์เก็บไว้บนอุปกรณ์ของคุณ เพื่อจุดประสงค์ดังต่อไปนี้:

- คุกกี้การใช้งาน (Functional Cookies): ใช้เพื่ออำนวยความสะดวกให้กับผู้เยี่ยมชมเว็บไซต์ เช่น การจดจำการตั้งค่าหรือข้อมูลการเข้าใช้งานเดิม เพื่อให้คุณไม่ต้องส่งข้อมูลใหม่ทุกครั้งที่เปิดหน้าเว็บ โดยคุกกี้ประเภทนี้จะทำงานในระหว่างที่คุณเข้าใช้งานเว็บไซต์เท่านั้น
- คุกกี้วิเคราะห์ข้อมูล (Analytical Cookies): ใช้คุกกี้วิเคราะห์ข้อมูล เช่น Google Analytics เพื่อวัตถุประสงค์ในการวิเคราะห์พฤติกรรมการใช้งานของผู้เยี่ยมชม เพื่อนำข้อมูลมาปรับปรุงการใช้งานเว็บไซต์ โดยเป็นการประมวลผลข้อมูลในรูปแบบที่ไม่ระบุตัวตน
- คุกกี้ของบุคคลที่สาม (Third-Party Cookies): เว็บไซต์อาจอนุญาตให้มีคุกกี้จากปลั๊กอินเครือข่ายสื่อสังคมออนไลน์ของบุคคลที่สาม เพื่อช่วยให้ผู้ใช้สามารถแบ่งปันเนื้อหาของเว็บไซต์บนเครือข่ายสังคมนั้นๆ ได้ โดยการใช้ข้อมูลที่เก็บรวบรวมโดยบุคคลที่สามผ่านปลั๊กอินเหล่านี้จะถูกกำหนดโดยนโยบายความเป็นส่วนตัวของบุคคลที่สามรายนั้นๆ เนื่องจากบริษัทไม่สามารถเข้าถึงหรือควบคุมคุกกี้เหล่านี้ได้

#### 7. การเปลี่ยนการตั้งค่าคุกกี้

คุณสามารถเปลี่ยนการตั้งค่าเว็บเบราเซอร์ของคุณให้แจ้งให้ทราบเมื่อมีการจัดเก็บคุกกี้ หรือตั้งค่าไม่ยอมรับคุกกี้จากเว็บไซต์นี้ได้

นโยบายความเป็นส่วนตัวและคุกกี้นี้อาจมีการเปลี่ยนแปลงเมื่อเวลาผ่านไป โดยการเปลี่ยนแปลงจะมีผลบังคับใช้ทันทีหลังจากประกาศนโยบายที่แก้ไขแล้วบนเว็บไซต์ ผู้ใช้เว็บไซต์ควรอ่านนโยบายความเป็นส่วนตัวและคุกกี้เป็นประจำเพื่อให้ทราบถึงการเปลี่ยนแปลงที่อาจเกิดขึ้น

#### Implementation and legal review requirements

- The Thai text above is the source content supplied for the disclaimer page; do not silently change its legal meaning during implementation.
- Add an English translation only after it has been reviewed for consistency with the approved Thai version.
- Add the age restriction, responsible-drinking notice, alcohol advertising restrictions, company identity, contact details, effective date, and last-updated date after those values are supplied and approved.
- Confirm that the privacy, cookie, analytics, and third-party sharing language matches the actual services enabled on Vercel and the website.
- Do not enable Google Analytics, social plugins, or other third-party cookies unless the relevant consent and privacy behavior has been implemented and approved.

## Phase 2 — ThaiYo product showcase

### Objective

Create the main product page after the product imagery and information are supplied. The design should feel premium, distinctly Thai, and aligned with the actual bottle, label, packaging, and brand story.

### Planned content areas

- Hero section with product photography
- Product name and concise positioning statement
- Origin and craft story
- Ingredients and production method, subject to substantiation
- Taste profile and serving suggestions, subject to legal approval
- Packaging or bottle details
- Responsible-consumption reminder
- Approved retailer, distributor, or contact information if applicable
- Navigation back to the disclaimer and policy page

### Visual direction

The final visual system will be defined from the supplied product assets. The initial direction is:

- Premium editorial composition with generous whitespace
- Thai cultural references used with restraint and authenticity
- Color palette derived from the product label and packaging
- High-quality photography with controlled lighting
- Elegant typography with reliable Thai and Latin-script support
- Subtle motion that does not interfere with readability or accessibility

Do not finalize the visual identity, color values, or product claims until the owner provides the product photos, logo assets, packaging references, and approved copy.

## Phase 3 — To be defined

Potential future scope may include a brand story, product variants, store locator, distributor or wholesale contact flow, events, recipe content, multilingual expansion, CMS editing, and campaign landing pages. No Phase 3 implementation should begin until its goals, compliance requirements, content ownership, and success measures are agreed.

## Initial routes

| Route | Purpose | Phase |
| --- | --- | --- |
| `/` | Age-gated ThaiYo landing page | 1 |
| `/disclaimer` | Full disclaimer and policy information | 1 |
| `/main` | ThaiYo Craft Sato main page and product showcase | 2 |

Routes may be renamed during implementation, but the age-gate must remain the first required visitor flow.

## Acceptance criteria for the first release

- The site deploys successfully to Vercel using the documented environment configuration.
- A visitor cannot reach the product page without completing the approved age-verification flow.
- Gregorian and Buddhist year inputs are both required and cross-validated.
- Invalid, inconsistent, and underage submissions show understandable messages in the active language.
- The disclaimer page is reachable without completing age verification.
- The landing page works on current mobile and desktop browsers.
- Keyboard navigation, focus states, labels, color contrast, and reduced-motion behavior are handled.
- No unapproved legal, health, product, or alcohol-consumption claims appear in production content.
- Automated checks cover year conversion, age calculation, validation failures, and the primary navigation flow.

## Information needed from the project owner

- Approved Thai and English brand name spelling
- Logo, bottle, packaging, and lifestyle images
- Product facts: ingredients, origin, alcohol percentage, volume, variants, and certifications
- Approved brand story and product copy
- Confirmed target market and legal age threshold
- Approved Thai and English disclaimer/policy text
- Company, distributor, and contact details
- Preferred domain name
- Analytics, cookie, and privacy requirements
- Any existing brand guidelines or reference websites

