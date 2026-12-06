import { FaBalanceScale, FaChalkboardTeacher, FaClipboardCheck, FaCogs, FaFileUpload, FaHeartbeat } from 'react-icons/fa'

const icons = {
  health: FaHeartbeat,
  training: FaChalkboardTeacher,
  solution: FaClipboardCheck,
  esocial: FaFileUpload,
  machine: FaCogs,
  pericia: FaBalanceScale,
}

export default function ServiceIcon({ name, ...props }) {
  const Icon = icons[name] ?? FaClipboardCheck
  return <Icon {...props} />
}
