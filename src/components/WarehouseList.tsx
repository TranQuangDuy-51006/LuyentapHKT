import React, { useState } from "react";
import { Table, Tag, Button, Input, Select, Space, Modal } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { Warehouse } from "../App";
import DeleteModal from "./DeleteModal";

interface Props {
  warehouses: Warehouse[];
  onDelete: (id: string) => void;
  onEdit: (warehouse: Warehouse) => void;
}

export default function WarehouseList({ warehouses, onDelete, onEdit }: Props) {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [editWarehouse, setEditWarehouse] = useState<Warehouse | null>(null);

  const columns = [
    {
      title: "Tên kho",
      dataIndex: "name",
      key: "name",
      render: (text: string) => <a>{text}</a>,
    },
    {
      title: "Địa chỉ",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) =>
        status === "active" ? (
          <Tag color="green">Hoạt động</Tag>
        ) : (
          <Tag color="red">Ngừng hoạt động</Tag>
        ),
    },
    {
      title: "Hành động",
      key: "action",
      render: (_: any, record: Warehouse) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            type="link"
            onClick={() => setEditWarehouse(record)}
          >
            Sửa
          </Button>
          <Button
            icon={<DeleteOutlined />}
            type="link"
            danger
            onClick={() => setDeleteId(record.id)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Table
        rowKey="id"
        dataSource={warehouses}
        columns={columns}
        pagination={false}
      />

      <DeleteModal
        open={!!deleteId}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            onDelete(deleteId);
            setDeleteId(null);
          }
        }}
      />

      {editWarehouse && (
        <Modal
          title="Chỉnh sửa kho"
          open={true}
          onOk={() => {
            onEdit(editWarehouse);
            setEditWarehouse(null);
          }}
          onCancel={() => setEditWarehouse(null)}
        >
          <Input
            style={{ marginBottom: 10 }}
            value={editWarehouse.name}
            onChange={(e) =>
              setEditWarehouse({ ...editWarehouse, name: e.target.value })
            }
            placeholder="Tên kho"
          />
          <Input
            style={{ marginBottom: 10 }}
            value={editWarehouse.address}
            onChange={(e) =>
              setEditWarehouse({ ...editWarehouse, address: e.target.value })
            }
            placeholder="Địa chỉ"
          />
          <Select
            value={editWarehouse.status}
            onChange={(val) =>
              setEditWarehouse({ ...editWarehouse, status: val })
            }
            style={{ width: "100%" }}
          >
            <Select.Option value="active">Hoạt động</Select.Option>
            <Select.Option value="inactive">Ngừng hoạt động</Select.Option>
          </Select>
        </Modal>
      )}
    </>
  );
}
