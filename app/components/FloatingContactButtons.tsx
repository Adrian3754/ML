
const phoneNumber = "+52 311 155 0550";
const normalizedPhoneNumber = phoneNumber.replace(/\D/g, "");
const whatsappMessage = encodeURIComponent(
  "Hola, me gustaría saber más sobre sus productos.",
);

const actionClasses =
  "flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900";

const actions = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${normalizedPhoneNumber}?text=${whatsappMessage}`,
    className: "bg-[#25D366] hover:bg-[#1fb95a]",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-8 w-8 drop-shadow-sm"
      >
        <path
          d="M20 11.5a8.5 8.5 0 0 1-12.5 7.4L4 20l1.2-3.5A8.5 8.5 0 1 1 20 11.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="m8.2 7.5-.6.7c-.5.6-.6 1.4-.2 2.1a10 10 0 0 0 6.3 6.3c.7.3 1.5.2 2.1-.2l.7-.6-2.4-2.3-1.2.9a7.8 7.8 0 0 1-3.5-3.5l.9-1.2-2.1-2.2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },

];

export default function FloatingContactButtons() {
  return (
    <aside
      aria-label="Opciones de contacto"
      className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-7 sm:right-7"
    >
      {actions.map((action) => (
        <a
          key={action.label}
          href={action.href}
          aria-label={action.label}
          title={action.label}
          className={`${actionClasses} ${action.className}`}
        >
          {action.icon}
        </a>
      ))}
    </aside>
  );
}
