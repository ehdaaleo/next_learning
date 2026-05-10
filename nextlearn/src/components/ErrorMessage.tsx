type ErrorMessageProps = {
  title?: string;
  message: string;
  action?: React.ReactNode;
};

export default function ErrorMessage({
  title = "Something went wrong",
  message,
  action,
}: ErrorMessageProps) {
  return (
    <div className="mx-auto max-w-xl rounded-lg border border-red-200 bg-red-50 p-6 text-center">
      <h2 className="text-xl font-semibold text-red-900">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-red-700">{message}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
