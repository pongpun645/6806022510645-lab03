// อุปกรณ์หนึ่งแถว
//
// CP1
//   - เขียน interface RowProps แล้วรับ { item }: RowProps
//   - แสดง "กล้อง · ว่าง" หรือ "โปรเจกเตอร์ · อาจารย์ยืม"
//   - ปุ่ม "ยืม" เมื่อว่าง หรือ "คืน" เมื่อถูกยืม และปุ่ม "ลบ" ทุกแถว
//   - import "./EquipmentRow.css" แล้วเลือก className เป็น "row free" หรือ "row busy"
//
// CP2
//   - รับ onBorrow, onReturn, onRemove ชนิด (id: number) => void


import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({
  item,
  onBorrow,
  onReturn,
  onRemove,
}: RowProps) {
  const available = item.status === "available";

  return (
    <li className={available ? "row free" : "row busy"}>
      {item.name} · {available ? "ว่าง" : `${item.borrowedBy ?? "มีผู้ยืม"} ยืม`}

      {available ? (
        <button onClick={() => onBorrow(item.id)}>ยืม</button>
      ) : (
        <button onClick={() => onReturn(item.id)}>คืน</button>
      )}

      <button onClick={() => onRemove(item.id)}>ลบ</button>
    </li>
  );
}
