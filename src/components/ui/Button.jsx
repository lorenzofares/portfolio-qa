const variants = {
  solid: 'border-accion bg-accion text-white',
  outline: 'border-terracota bg-transparent text-terracota',
}

export default function Button({ as: Tag = 'a', variant = 'solid', className = '', ...props }) {
  return (
    <Tag
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-id border px-5 py-2 font-mono text-[15px] font-semibold transition-transform hover:-translate-y-0.5 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}