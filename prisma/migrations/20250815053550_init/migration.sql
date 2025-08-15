-- CreateTable
CREATE TABLE "public"."Time" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "Time_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Pontuacao" (
    "id" SERIAL NOT NULL,
    "valor" INTEGER NOT NULL,
    "timeId" INTEGER NOT NULL,
    "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pontuacao_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Pontuacao" ADD CONSTRAINT "Pontuacao_timeId_fkey" FOREIGN KEY ("timeId") REFERENCES "public"."Time"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
