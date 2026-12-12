import type { RichTextBlock } from '@/payload-types'

type Entry = ['h2' | 'h3' | 'p', string] | ['ul', [string, string][]]

// Transcribed from the five sections of ../msit-website-reference/pages/PrivacyPolicy.tsx.
const sections: Entry[][] = [
  [
    [
      "h2",
      "1. Introduction"
    ],
    [
      "p",
      "Welcome to Maharaja Surajmal Institute of Technology (MSIT). We respect your privacy and are committed to protecting the personal data of our students, faculty, staff, and website visitors. This Privacy Policy outlines how we collect, use, and safeguard your information when you interact with our digital platforms."
    ]
  ],
  [
    [
      "h2",
      "2. Information We Collect"
    ],
    [
      "h3",
      "Personal Data"
    ],
    [
      "p",
      "While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you, including names, email addresses, and phone numbers via admission forms or inquiries."
    ],
    [
      "h3",
      "Usage Data"
    ],
    [
      "p",
      "Usage Data is collected automatically when using the Service. This may include your device's IP address, browser type, page visit duration, and other diagnostic data to improve site performance."
    ]
  ],
  [
    [
      "h2",
      "3. How We Use Your Data"
    ],
    [
      "ul",
      [
        [
          "To provide and maintain our Service:",
          "Including to monitor the usage of our Service."
        ],
        [
          "To manage Your Account:",
          "To manage Your registration as a user of the Service and student portal."
        ],
        [
          "For academic purposes:",
          "Processing admissions, maintaining academic records, and facilitating examinations."
        ],
        [
          "To contact You:",
          "By email, telephone calls, SMS, or other equivalent forms of electronic communication regarding updates or informative communications related to campus events and placements."
        ]
      ]
    ]
  ],
  [
    [
      "h2",
      "4. Data Security"
    ],
    [
      "p",
      "The security of Your Personal Data is important to Us. We implement enterprise-grade security measures to prevent unauthorized access, disclosure, or modification of student records. However, no method of transmission over the Internet is 100% secure, and we strive to use commercially acceptable means to protect Your Personal Data."
    ]
  ],
  [
    [
      "h2",
      "5. Contact Us"
    ],
    [
      "p",
      "If you have any questions about this Privacy Policy, You can contact us:"
    ],
    [
      "ul",
      [
        [
          "Email:",
          "privacy@msit.in"
        ],
        [
          "Address:",
          "Maharaja Surajmal Institute of Technology, C-4, Janakpuri, New Delhi"
        ]
      ]
    ]
  ]
]

const text = (value: string, bold = false) => ({
  type: 'text', version: 1, detail: 0, format: bold ? 1 : 0, mode: 'normal', style: '', text: value,
})

export const privacyContent: RichTextBlock[] = sections.map(section => ({
  blockType: 'rich-text',
  body: {
    root: {
      type: 'root', version: 1, direction: 'ltr', format: '', indent: 0,
      children: section.map(entry => {
        const base = { version: 1, direction: 'ltr', format: '', indent: 0 }
        if (entry[0] === 'ul') {
          return { ...base, type: 'list', listType: 'bullet', tag: 'ul', start: 1,
            children: entry[1].map(([lead, body], index) => ({
              ...base, type: 'listitem', value: index + 1, children: [text(lead, true), text(' ' + body)],
            })),
          }
        }
        return entry[0] === 'p'
          ? { ...base, type: 'paragraph', children: [text(entry[1])] }
          : { ...base, type: 'heading', tag: entry[0], children: [text(entry[1])] }
      }),
    },
  },
}))
