import pandas as pd
import requests
from bs4 import BeautifulSoup
import json
import re

df = pd.read_excel('落地页链接.xlsx')
urls = df['链接'].tolist()

results = []
headers = {
    'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
}

for idx, url in enumerate(urls):
    print(f"Scraping URL {idx+1}/{len(urls)}: {url}")
    platform_info = {
        "id": f"platform_{idx+1}",
        "name": f"平台{idx+1}",
        "description": "精选贷款平台，合规持牌机构。",
        "tags": ["持牌机构", "纯线上"],
        "max_amount": "未知",
        "interest_rate": "未知",
        "speed": "未知",
        "apply_url": url,
        "details": {}
    }
    try:
        r = requests.get(url, headers=headers, timeout=10)
        r.encoding = 'utf-8'
        html = r.text
        soup = BeautifulSoup(html, 'html.parser')
        
        text_content = soup.get_text(separator=' ', strip=True)
        
        # 提取最高额度
        amount_match = re.search(r'(最高(?:可借)?(?:额度)?)[:：]?\s*(\d+[万w]?)', text_content)
        if amount_match:
            platform_info["max_amount"] = amount_match.group(2)
        else:
            amount_match = re.search(r'(\d+)[万w]', text_content)
            if amount_match:
                platform_info["max_amount"] = amount_match.group(1) + "万"

        # 提取利率
        rate_match = re.search(r'(年化(?:利率)?)\s*[:：]?\s*([0-9.]+%[~\-][0-9.]+%|[0-9.]+%起)', text_content)
        if rate_match:
            platform_info["interest_rate"] = rate_match.group(2)
        else:
            rate_match = re.search(r'([0-9.]+%[~\-][0-9.]+%|[0-9.]+%起)', text_content)
            if rate_match:
                platform_info["interest_rate"] = rate_match.group(1)
                
        # 尝试提取名称 (如果有 title 或特定标签)
        title = soup.title.string if soup.title else ""
        if title:
            clean_title = re.sub(r'申请|借款|贷款|落地页|-.*|_.*', '', title).strip()
            if clean_title:
                platform_info["name"] = clean_title
                
        print(f"  -> {platform_info['name']} | {platform_info['max_amount']} | {platform_info['interest_rate']}")
        
    except Exception as e:
        print(f"  Error: {e}")
        
    results.append(platform_info)

with open('scraped_platforms.json', 'w', encoding='utf-8') as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

print("Scraping completed. Saved to scraped_platforms.json")