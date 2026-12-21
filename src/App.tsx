// App: component แม่ เก็บข้อมูลและส่งลงไปให้ลูก
//
// CP1 หน้าจอนิ่ง (ยังไม่มี state)
//   - const items = loadItems();
//   - ใส่ <EquipmentList items={items} />
//   - แสดงบรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" นับที่ว่างด้วย listAvailable(items)
//
// CP2 ยืม คืน ลบ
//   - เปลี่ยน items เป็น useState<Equipment[]>(loadItems)
//   - เขียน handleBorrow, handleReturn, handleRemove
//     แต่ละตัว: เรียกกฎจาก borrowRules.ts ได้ array ใหม่ → setItems → saveItems
//   - ส่งฟังก์ชันลงไปทาง props: onBorrow, onReturn, onRemove
//
// CP3 ฟอร์มและข้อความ error
//   - เพิ่ม state message แล้วแสดงด้วย <p role="alert"> เมื่อมีข้อความ
//   - เขียน handleAdd ส่งให้ <AddForm> คืน true เมื่อเพิ่มสำเร็จ
//   - ครอบด้วย try/catch คำนวณค่าใหม่ให้เสร็จก่อน แล้วค่อย set
//
// CP4 ชื่อแท็บ และซ่อนฟอร์ม
//   1. useEffect ตั้ง document.title เป็น "ว่าง 2 ชิ้น" ตามจำนวนที่ว่าง
//   2. เพิ่ม state open (เริ่มที่ true) กับปุ่ม "ซ่อนฟอร์ม" / "เปิดฟอร์ม"
//      แล้วแสดงฟอร์มด้วย {open && <AddForm ... />}
//   3. หลังเรียนช่วง F: ย้าย useEffect จากข้อ 1 ไปไว้ที่ src/hooks/useDocumentTitle.ts



import { useState } from "react";
import type { Equipment } from "./types";

import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";

import { loadItems, saveItems } from "./data/store";

import {
  listAvailable,
  borrowItem,
  returnItem,
  removeItem,
  addItem,
} from "./domain/borrowRules";

import { useDocumentTitle } from "./hooks/useDocumentTitle";

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  const availableCount = listAvailable(items).length;

  // CP4: ใช้ Custom Hook ตั้งชื่อแท็บ
 useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  // CP2: ยืมอุปกรณ์
  const handleBorrow = (id: number) => {
    try {
      const nextItems = borrowItem(items, id, USER_ID);

      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถยืมอุปกรณ์ได้"
      );
    }
  };

  // CP2: คืนอุปกรณ์
  const handleReturn = (id: number) => {
    try {
      const nextItems = returnItem(items, id);

      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถคืนอุปกรณ์ได้"
      );
    }
  };

  // CP2: ลบอุปกรณ์
  const handleRemove = (id: number) => {
    try {
      const nextItems = removeItem(items, id);

      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถลบอุปกรณ์ได้"
      );
    }
  };

  // CP3: เพิ่มอุปกรณ์
  const handleAdd = (name: string): boolean => {
    try {
      const nextItems = addItem(items, name);

      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");

      return true;
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "ไม่สามารถเพิ่มอุปกรณ์ได้"
      );

      return false;
    }
  };

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>

      {/* CP1: สรุปรายการอุปกรณ์ */}
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      </p>

      {/* CP3: แสดงข้อความแจ้งเตือน */}
      {message && (
        <p role="alert">
          {message}
        </p>
      )}

      {/* CP4: ซ่อนและเปิดฟอร์ม */}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {open && <AddForm onAdd={handleAdd} />}

      {/* CP1–CP2: แสดงรายการและส่งฟังก์ชันให้ลูก */}
      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}
