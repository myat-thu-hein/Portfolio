/* ==================================================================
   CERTIFICATIONS
   Only list certifications you actually hold.
   Each one appears as a card in the Certifications section.

   Fields
     title          Certification name                       (required)
     issuer         Issuing organisation                     (required)
     credentialUrl  Link where it can be verified            (optional)
     credentialId   Credential / certificate ID              (optional)
     image          Certificate image (optional, website only). Put the file in
                    public/images/certifications/ and write the path WITHOUT "public":
                    image: '/images/certifications/MyCertificate.webp'

   Example — copy one block per certification:
   {
     title: 'Certificate name',
     issuer: 'Issuing organisation',
     image: '/images/certifications/MyCertificate.webp',
     credentialUrl: 'https://www.coursera.org/verify/…',
   },

   When the list is empty, the Certifications section and its menu link
   are hidden.
   ================================================================== */
import type { Certification } from '@/types'

export const certifications: Certification[] = [
  // Image paths start at the site root: a file in public/images/certifications/ is '/images/certifications/<file>'
  // (do not include "public" in the path).
  {
    title: 'IBM Full Stack Software Developer',
    issuer: 'IBM',
    image: '/images/certifications/IBMFullStack.webp',
    credentialUrl: 'https://coursera.org/verify/professional-cert/GI782N26GC4P',
  },
  {
    title: 'Linux System Administration',
    issuer: 'Edureka',
    image: '/images/certifications/LinuxSystem.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/certificate/39W6Z82AI9JY',
  },
  {
    title: 'Google IT Support',
    issuer: 'Google',
    image: '/images/certifications/ITSupport.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/UZGPTQ2LAIJ0',
  },
  {
    title: 'Network Fundamentals',
    issuer: 'Cisco',
    image: '/images/certifications/NetworkFundamentals.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/certificate/JU9VQ4S77RT2',
  },
  {
    title: 'Google UX Design',
    issuer: 'Google',
    image: '/images/certifications/UXDesign.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/VCUGKB0BK79D',
  },
]
