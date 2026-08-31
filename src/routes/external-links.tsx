import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/external-links')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="min-h-screen p-8 py-24">
      <h1 className="text-2xl font-bold mb-4">Các liên kết</h1>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <a
            href="https://kpv.vn/liturgy/hours"
            target="_blank"
            rel="noopener noreferrer"
          >
            Các Giờ Kinh Phụng Vụ
          </a>
        </li>
        <li>
          <a
            href="https://kpv.vn/liturgy/mass-readings"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bài đọc Thánh lễ
          </a>
        </li>
      </ul>
    </div>
  )
}
