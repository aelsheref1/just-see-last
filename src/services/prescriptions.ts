import { supabase } from "@/src/lib/supabase";

export async function uploadPrescription(file: File) {
  const fileName =
    Date.now() + "-" + file.name.replace(/\s/g, "-");

  const { error } = await supabase.storage
    .from("prescriptions")
    .upload(fileName, file);

  if (error) throw error;

  const { data } = supabase.storage
    .from("prescriptions")
    .getPublicUrl(fileName);

  return data.publicUrl;
}

export async function savePrescription(data: any) {
  const { error } = await supabase
    .from("prescriptions")
    .insert([data]);

  if (error) throw error;
}
