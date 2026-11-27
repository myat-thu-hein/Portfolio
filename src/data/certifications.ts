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
     image          Certificate image in /public/images/certifications (optional, website only)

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
  // Add `credentialUrl: 'https://…'` to show a "View credential" button (and print the link on the CV),
  // and `image: '/images/certifications/<file>.webp'` to show the certificate picture on the website.
  { title: 'Google Project Management', issuer: 'Google',image:'/public/images/certifications/ProjectManagement.png',credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/DC6R1HJ4MUCW' },
  { title: 'Google UX Design', issuer: 'Google',image:'/public/images/certifications/UXDesign.png',credentialUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/VCUGKB0BK79D' },
  { title: 'Google IT Support', issuer: 'Google',image:'/public/images/certifications/ITSupport.png',credentialUrl: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/UZGPTQ2LAIJ0' },
  { title: 'Linux System Administration', issuer: 'Edureka',image:'/public/images/certifications/LinuxSystem.png',credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/certificate/39W6Z82AI9JY' },
  { title: 'Network Fundamentals Specialization', issuer: 'Cisco Networking Academy',image:'/public/images/certifications/NetworkFundamentals.png',credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/certificate/JU9VQ4S77RT2' },
  { title: 'Network Architecture', issuer: 'Cisco Networking Academy',image:'/public/images/certifications/Network.png',credentialUrl: 'https://www.coursera.org/account/accomplishments/records/XXMJ5FKNLLHD' },
]
