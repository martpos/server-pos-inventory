> [!NOTE]
> This file serves as a guide and planning for the system. The implementation of the concepts described here is pending and will soon be implemented in the code.

# Inventory System Model Interfaces

## Description

This document describes the interfaces of the models for the inventory management system, including the data structure and associated methods for each model.

## Inventory Model

```typescript
interface Inventory {
  id: number;
  name: string;
  description: string;
  pin: number | null;
  totalFolders: number;
  totalProducts: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}
```

## Folder Model

```typescript
interface Folder {
  id: number;
  name: string;
  description: string;
  totalProducts: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  inventoryRef: number;
}
```

## BasicProduct Model

```typescript
interface BasicProduct {
  id: number;
  name: string;
  price: number;
  picture: { url: string; publicId: string };
  folderRef: number;
  inventoryRef: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}
```
