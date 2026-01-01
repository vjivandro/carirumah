'use server'

import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

// CREATE
export async function createProduct(formData: FormData) {
  const name = formData.get("name") as string
  const price = Number(formData.get("price"))
  const description = formData.get("description") as string

  await prisma.product.create({
    data: { name, price, description },
  })

  revalidatePath("/dashboard") 
  redirect("/dashboard")
}

// READ
export async function getProducts() {
  return await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  })
}

// DELETE
export async function deleteProduct(id: string) {
  await prisma.product.delete({ where: { id } })
  revalidatePath("/dashboard")
}