import { z } from "zod";

export const activitySchema = z.object({
  title: z.string().min(3, "Judul minimal 3 karakter.").max(120, "Judul terlalu panjang."),
  activityType: z.enum(["RUNNING", "CYCLING"], {
    message: "Tipe aktivitas harus Running atau Cycling.",
  }),
  date: z.string().min(1, "Tanggal aktivitas wajib diisi."),
  distance: z.coerce
    .number()
    .positive("Jarak harus lebih dari 0.")
    .max(1000, "Jarak terlalu besar."),
  duration: z.coerce
    .number()
    .int("Durasi harus berupa menit.")
    .positive("Durasi harus lebih dari 0.")
    .max(100000, "Durasi terlalu besar."),
  calories: z.coerce
    .number()
    .int("Kalori harus berupa angka bulat.")
    .nonnegative("Kalori tidak boleh negatif.")
    .max(100000, "Kalori terlalu besar."),
  notes: z.string().max(500, "Catatan maksimal 500 karakter.").optional(),
});

export type ActivityInput = z.infer<typeof activitySchema>;
