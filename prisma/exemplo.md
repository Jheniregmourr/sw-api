model Person {
  id          String  @id @default(uuid())
  swapiId     Int     @unique @map("swapi_id")
  name        String
  heightCm    Int?    @map("height_cm")
  homeworldId String? @map("homeworld_id")

  homeworld Planet? @relation(
    fields: [homeworldId],
    references: [id]
  )

  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  @@index([homeworldId])
  @@map("people")
}

model Planet {
  id      String @id @default(uuid())
  swapiId Int    @unique @map("swapi_id")
  name    String

  residents Person[]

  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt

  @@map("planets")
}