import re

with open('src/data.ts', 'r') as f:
    content = f.read()

# Add more rows to DEFAULT_CSV_CONTENT
additional_rows = ""
import random
import datetime

start_time = datetime.datetime(2026, 7, 6, 9, 12, 0)
for i in range(109, 160):
    start_time += datetime.timedelta(minutes=random.randint(5, 30))
    time_str = start_time.strftime("%Y-%m-%dT%H:%M:%S")
    amount = random.randint(1000, 50000)
    user = f"U_M{random.randint(100, 900)}"
    ip = f"192.168.12.{random.randint(10, 200)}"
    session = f"SESS-{random.randint(1000, 9999)}"
    additional_rows += f"LOG-{i},{time_str},{user},Active,Initiate,swift_gateway,{amount},{ip},{session},Yes\n"

old_csv = "LOG-108,2026-07-06T15:05:44,U_S302,Active,Read,prod_ledger_db,,192.168.10.101,SESS-8922,No"
new_csv = old_csv + "\n" + additional_rows.strip()

content = content.replace(old_csv, new_csv)

with open('src/data.ts', 'w') as f:
    f.write(content)
