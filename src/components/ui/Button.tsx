import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { buttonStyles, type StyleOptions } from './buttonStyles'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyleOptions & { children: ReactNode }

export function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonStyles({ variant, size, className })} {...props} />
}

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & StyleOptions & { children: ReactNode }

export function ButtonAnchor({ variant, size, className, ...props }: AnchorProps) {
  return <a className={buttonStyles({ variant, size, className })} {...props} />
}
