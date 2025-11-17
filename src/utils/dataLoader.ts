import fs from 'fs';
import path from 'path';

/**
 * JSONファイルからデータを読み込む関数
 * @param filename - 読み込むJSONファイル名（例: 'homepage.json'）
 * @returns JSONデータのオブジェクト
 */
export async function getPageData<T = any>(filename: string): Promise<T> {
  try {
    const filePath = path.join(process.cwd(), 'src/data', filename);
    const fileContent = await fs.promises.readFile(filePath, 'utf8');
    return JSON.parse(fileContent) as T;
  } catch (error) {
    console.error(`Error loading data from ${filename}:`, error);
    throw new Error(`Failed to load data from ${filename}`);
  }
}

/**
 * 複数のJSONファイルを一度に読み込む関数
 * @param filenames - 読み込むJSONファイル名の配列
 * @returns ファイル名をキーとしたオブジェクト
 */
export async function getMultiplePageData(filenames: string[]): Promise<Record<string, any>> {
  const data: Record<string, any> = {};
  
  await Promise.all(
    filenames.map(async (filename) => {
      const key = filename.replace('.json', '');
      data[key] = await getPageData(filename);
    })
  );
  
  return data;
}

