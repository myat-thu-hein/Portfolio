/* ==================================================================
   CERTIFICATIONS
   Only list certifications you actually hold. Add as many as you
   like — each one appears as a card in the Certifications section
   AND as a line in the generated CV (run `npm run cv` afterwards).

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
     title: 'Google IT Support Professional Certificate',
     issuer: 'Google · Coursera',
     credentialUrl: 'https://www.coursera.org/account/accomplishments/…',
     credentialId: 'ABC123',
   },
   {
     title: 'Introduction to Networks (CCNA 1)',
     issuer: 'Cisco Networking Academy',
   },

   Entries marked `isPlaceholder: true` are never printed on the CV. When the
   list is empty, the Certifications section and its menu link are hidden,
   and the CV leaves the section out.
   ================================================================== */
import type { Certification } from '@/types'

export const certifications: Certification[] = [
  // Image paths start at the site root: a file in public/images/certifications/ is '/images/certifications/<file>'
  // (do not include "public" in the path).
  {
    title: 'Google Project Management',
    issuer: 'Google',
    image: '/images/certifications/ProjectManagement.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/DC6R1HJ4MUCW',
  },
  {
    title: 'Google UX Design',
    issuer: 'Google',
    image: '/images/certifications/UXDesign.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/VCUGKB0BK79D',
  },
  {
    title: 'Google IT Support',
    issuer: 'Google',
    image: '/images/certifications/ITSupport.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/UZGPTQ2LAIJ0',
  },
  {
    title: 'Linux System Administration',
    issuer: 'Edureka',
    image: '/images/certifications/LinuxSystem.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/certificate/39W6Z82AI9JY',
  },
  {
    title: 'Network Fundamentals Specialization',
    issuer: 'Cisco Networking Academy',
    image: '/images/certifications/NetworkFundamentals.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/certificate/JU9VQ4S77RT2',
  },
  {
    title: 'Network Architecture',
    issuer: 'Cisco Networking Academy',
    image: '/images/certifications/Network.webp',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/records/XXMJ5FKNLLHD',
  },
]
