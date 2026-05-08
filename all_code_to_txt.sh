#!/bin/bash

OUTPUT_FILE="project_snapshot.txt"
rm -f "$OUTPUT_FILE"
touch "$OUTPUT_FILE"

echo "================================================"
echo "   🚀 MY-PORTFOLIOS SMART CODE COLLECTOR"
echo "================================================"

# 1. รวบรวมโครงสร้างโปรเจ็คด้วย tree ไว้ด้านบนสุด
echo "[+] กำลังสร้างโครงสร้างโปรเจ็ค (Tree)..."
echo "--- Project Structure ---" >> "$OUTPUT_FILE"
if command -v tree &> /dev/null; then
    # ใช้ tree ตัดโฟลเดอร์ที่ไม่จำเป็นออก
    tree -I "node_modules|.git|.next" -a >> "$OUTPUT_FILE"
else
    # Fallback กรณีไม่มีคำสั่ง tree ในเครื่อง (เช่น บาง Linux distros)
    find . -not -path "*/node_modules/*" -not -path "*/.git/*" -not -path "*/.next/*" | sort >> "$OUTPUT_FILE"
fi
echo -e "\n\n" >> "$OUTPUT_FILE"

# ฟังก์ชันแสดงขนาดและเพิ่มไฟล์ (ป้องกันข้อมูลซ้ำ)
add_file() {
    local file=$1
    if [ -f "$file" ]; then
        if grep -q "--- $file " "$OUTPUT_FILE" 2>/dev/null; then
            echo "   [!] ข้าม: $file (เพิ่มไปแล้ว)"
        else
            local size=$(du -sh "$file" | cut -f1)
            echo "   [+] เพิ่มไฟล์: $file ($size)"
            echo -e "\n--- $file ($size) ---" >> "$OUTPUT_FILE"
            cat "$file" >> "$OUTPUT_FILE"
        fi
    fi
}

echo "[+] กำลังรวบรวมไฟล์โค้ด..."

# 2. กำหนดกลุ่มไฟล์และโฟลเดอร์ที่ต้องการดึงอัตโนมัติ

# - ไฟล์ Config หลักๆ ของโปรเจ็ค
for f in package.json tsconfig.json tailwind.config.ts postcss.config.mjs next.config.ts next.config.mjs next.config.js .env; do
    add_file "$f"
done

# - โฟลเดอร์ src/app (ดึง .tsx, .ts, .css)
if [ -d "src/app" ]; then
    find src/app -type f \( -name "*.tsx" -o -name "*.ts" -o -name "*.css" \) 2>/dev/null | while read f; do
        add_file "$f"
    done
# เผื่อกรณีไม่ได้ใช้โฟลเดอร์ src
elif [ -d "app" ]; then
    find app -type f \( -name "*.tsx" -o -name "*.ts" -o -name "*.css" \) 2>/dev/null | while read f; do
        add_file "$f"
    done
fi

# - โฟลเดอร์ src/components
if [ -d "src/components" ]; then
    find src/components -type f \( -name "*.tsx" -o -name "*.ts" \) 2>/dev/null | while read f; do
        add_file "$f"
    done
fi

# - โฟลเดอร์อื่นๆ ที่เกี่ยวข้อง (lib, utils, types, hooks)
for dir in "src/lib" "src/utils" "src/types" "src/hooks"; do
    if [ -d "$dir" ]; then
        find "$dir" -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | while read f; do
            add_file "$f"
        done
    fi
done

# สรุปผล
if [ -s "$OUTPUT_FILE" ]; then
    final_size=$(du -sh "$OUTPUT_FILE" | cut -f1)
    echo -e "\n================================================"
    echo " 🎉 เรียบร้อย! ข้อมูลถูกรวมไว้ที่: $OUTPUT_FILE ($final_size)"
    echo "================================================"
else
    echo -e "\n❌ ไม่มีไฟล์ถูกดึงมาเลย ลองเช็คโครงสร้างโปรเจ็คดูครับ"
    rm -f "$OUTPUT_FILE"
fi
