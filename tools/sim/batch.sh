cd /home/claude/work/sim
for k in "$@"; do timeout 1200 python3 run_sim.py /home/claude/work/sim/$k.html ${N:-5000} /home/claude/work/sim/$k.json > /home/claude/work/sim/$k.log 2>&1 & done
wait
