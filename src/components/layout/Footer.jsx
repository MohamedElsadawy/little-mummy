export default function Footer() {
  return (
    <footer className="bg-gray-100 text-center p-4 border-t">
      <p className="text-sm text-gray-600">
        © {new Date().getFullYear()} The little Mummy. All rights reserved.
      </p>
    </footer>
  );
}
