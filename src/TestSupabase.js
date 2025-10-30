import React, { useEffect } from "react";
import { supabase } from "./supabaseClient";

export default function TestSupabase() {
  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase.from("users_mood").select("*").limit(1);
      if (error) console.error("❌ Supabase Error:", error);
      else console.log("✅ Supabase Connected!", data);
    }
    testConnection();
  }, []);

  return <h3>Check console for Supabase connection test</h3>;
}
