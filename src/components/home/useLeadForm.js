import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

export default function useLeadForm() {
  const [sent, setSent] = useState(false)
  const isSending = useRef(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity() || isSending.current) return

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      window.alert(
        'Email is not configured yet. Please email info@vrdreamspace.com directly.',
      )
      return
    }

    isSending.current = true
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey })
      form.reset()
      setSent(true)
    } catch (error) {
      console.error('EmailJS enquiry submission failed.', error)
      window.alert(
        'Your enquiry could not be sent. Please try again or email info@vrdreamspace.com.',
      )
    } finally {
      isSending.current = false
    }
  }

  return { sent, onSubmit }
}
