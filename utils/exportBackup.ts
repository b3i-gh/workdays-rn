import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { loadData, STORAGE_KEYS } from "./storage";

export const exportBackup = async () => {
  try {
    const workDays = (await loadData(STORAGE_KEYS.workDays)) ?? {};
    const expenses = (await loadData(STORAGE_KEYS.savings)) ?? [];
    const invoicePaymentDates =
      (await loadData(STORAGE_KEYS.invoicePaymentDates)) ?? {};
    const taxInputs2026 = await loadData(STORAGE_KEYS.taxInputs2026);

    // Keep all days with their status (worked, vacation, sick)
    const filteredWorkDays = Object.entries(workDays).reduce(
      (acc, [date, status]) => {
        if (typeof status === "string" && status) {
          acc[date] = status;
        }
        return acc;
      },
      {} as Record<string, string>,
    );

    const backupData = {
      exportedAt: new Date().toISOString(),
      workDays: filteredWorkDays,
      expenses,
      invoicePaymentDates,
      taxInputs2026,
    };

    const json = JSON.stringify(backupData, null, 2);
    const fileUri =
      FileSystem.documentDirectory + `workdays-backup-${Date.now()}.json`;

    await FileSystem.writeAsStringAsync(fileUri, json);

    await Sharing.shareAsync(fileUri);
  } catch (error) {
    console.error("Export error:", error);
    throw error;
  }
};
