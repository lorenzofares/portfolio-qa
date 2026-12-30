export default function SuiteHeading({ name, className = 'text-pass' }) {
  return <p className={`font-mono text-sm ${className}`}>describe('{name}')</p>
}