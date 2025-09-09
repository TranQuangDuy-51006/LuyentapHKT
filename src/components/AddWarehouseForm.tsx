import React, { useState } from "react";
import { Input, Button, Select, Space } from "antd";
import { v4 as uuidv4 } from "uuid";
import type { Warehouse } from "../App";

interface Props {
  onAdd: (warehouse: Warehouse) => void;
}

export default function AddWarehouseForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<"active" | "inactive">("active");

  const handleAdd = () => {
    if (!name.trim()) {
      alert("Tên kho không được để trống!");
      return;
    }
    const newWarehouse: Warehouse = {
      id: uuidv4(),
      name,
      address,
      status,
    };
    onAdd(newWarehouse);
    setName("");
    setAddress("");
    setStatus("active");
  };

  return (
    <Space style={{ marginBottom: 20 }}>
      <Input
        placeholder="Tên kho"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        placeholder="Địa chỉ"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <Select
        value={status}
        onChange={(val) => setStatus(val)}
        style={{ width: 150 }}
      >
        <Select.Option value="active">Hoạt động</Select.Option>
        <Select.Option value="inactive">Ngừng hoạt động</Select.Option>
      </Select>
      <Button type="primary" onClick={handleAdd}>
        Thêm
      </Button>
    </Space>
  );
}
