"""
Builds public/downloads/30-hooks-for-coaches.pdf, the free lead magnet.

Edit the HOOKS list below, then run from the project root:
    python scripts/build-hooks-pdf.py
Requires: pip install reportlab
"""

from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor

INK = HexColor("#0E0F12")
GRAPHITE = HexColor("#1B1D22")
PAPER = HexColor("#F3EEE4")
ORANGE = HexColor("#FF5A1F")
MUTED = HexColor("#6B6A66")
COLORS = [HexColor(c) for c in ("#F5B731", "#3DDC97", "#FF4F9A", "#FF5A1F", "#8E3F28", "#F5B731")]

OUT = "public/downloads/30-hooks-for-coaches.pdf"
W, H = letter
M = 54  # margin

HOOKS = [
    ("Contrarian", "Challenge a belief your audience holds.", [
        ("Stop posting tips. Your clients don't buy tips. They buy [result].", "When your feed is full of advice that isn't converting."),
        ("The advice everyone gives about [topic] is keeping you stuck. Here's what I tell clients instead.", "To show your method is different."),
        ("Unpopular opinion: you don't need more [motivation / followers / discipline]. You need [your idea].", "For a strong point of view people will share."),
        ("[Common practice] doesn't work for [your audience]. Here's why.", "When your niche has its own rules."),
        ("I'd never tell a client to [common advice]. This is what we do instead.", "To position your framework."),
    ]),
    ("Story", "Open a loop people need to close.", [
        ("Two years ago I [low point]. Today [result]. One thing changed.", "Origin and transformation content."),
        ("A client told me last week: \"[exact words]\". Here's what I said.", "Turns a real session into a lesson."),
        ("The worst session I ever ran taught me this.", "Vulnerability builds trust fast."),
        ("I almost quit coaching in [year]. This conversation stopped me.", "Your 'why' content."),
        ("My first client paid me $[x]. Here's what I'd do differently today.", "Experience without bragging."),
    ]),
    ("Proof", "Lead with a result, then explain it.", [
        ("How a [client type] went from [before] to [after] in [time], without [thing they hate].", "Client results (with permission)."),
        ("This one question took a client from [stuck] to [result] in a single session.", "Shows your skill in one moment."),
        ("[Number] clients. Same mistake. Here's the pattern.", "Authority from experience."),
        ("The exact framework I used to help [client] [result].", "Saves and shares."),
        ("Before we worked together, [client] [before state]. This is what changed first.", "Makes the transformation concrete."),
    ]),
    ("Mistake", "Name a problem they didn't know they had.", [
        ("If you're a [audience] and you're still [behaviour], watch this.", "Direct, specific call-out."),
        ("3 signs you're [problem]. The second one surprises everyone.", "List content that holds attention."),
        ("The mistake I see in almost every [audience] I coach.", "Positions you as the one who sees it."),
        ("You're not [lazy / bad at X]. You're [real reason].", "Reframes shame into insight."),
        ("Don't [action] until you've done this.", "Practical, save-worthy."),
    ]),
    ("Curiosity", "Promise something they haven't heard.", [
        ("Nobody talks about this part of [goal].", "Behind-the-scenes truth."),
        ("This is the question I ask every new client. Most can't answer it.", "Invites viewers to answer in their heads."),
        ("Here's what [result] actually looks like behind the scenes.", "Breaks the highlight-reel illusion."),
        ("I tracked [behaviour] for 30 days. The result wasn't what I expected.", "Experiment content."),
        ("There's a reason [goal] feels harder for you, and it's not what you think.", "Empathy plus a twist."),
    ]),
    ("Invitation", "Start the conversation that leads to a DM.", [
        ("If you're a [specific person] who [specific situation], this is for you.", "Qualifies your ideal client."),
        ("Save this if you've ever [relatable moment].", "Drives saves, which boosts reach."),
        ("Tell me you're a [audience] without telling me. I'll go first.", "Community and comments."),
        ("3 questions to ask yourself before you [decision].", "Useful and personal."),
        ("Comment \"[word]\" and I'll send you [resource].", "Turns viewers into DMs. Use it sparingly."),
    ]),
]


def header_bar(c, label):
    c.setFillColor(INK)
    c.rect(0, H - 40, W, 40, fill=1, stroke=0)
    c.setFillColor(PAPER)
    c.setFont("Courier-Bold", 9)
    c.drawString(M, H - 25, "ERSON.STUDIO")
    c.drawRightString(W - M, H - 25, label.upper())


def footer(c, page):
    c.setFillColor(MUTED)
    c.setFont("Courier", 8)
    c.drawString(M, 30, "30 hooks that get coaches DMs · erson.studio")
    c.drawRightString(W - M, 30, f"{page:02d}")


def wrap(c, text, font, size, width):
    words, lines, line = text.split(), [], ""
    for w in words:
        test = (line + " " + w).strip()
        if c.stringWidth(test, font, size) <= width:
            line = test
        else:
            lines.append(line)
            line = w
    if line:
        lines.append(line)
    return lines


def logo(c, x, y, r):
    """The clock mark: ring + orange quarter wedge."""
    c.setStrokeColor(PAPER)
    c.setLineWidth(r * 0.27)
    c.arc(x - r * 0.87, y - r * 0.87, x + r * 0.87, y + r * 0.87, 92, 266)
    c.setFillColor(ORANGE)
    p = c.beginPath()
    p.moveTo(x + r * 0.05, y + r * 0.05)
    p.arcTo(x - r + r * 0.05, y - r + r * 0.05, x + r + r * 0.05, y + r + r * 0.05, 0, 90)
    p.close()
    c.drawPath(p, fill=1, stroke=0)


def cover(c):
    c.setFillColor(INK)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    logo(c, W - M - 60, H - M - 70, 52)
    c.setFillColor(PAPER)
    c.setFont("Courier-Bold", 10)
    c.drawString(M, H - M - 10, "ERSON.STUDIO · FREE GUIDE")
    c.setFont("Helvetica-Bold", 46)
    y = H / 2 + 80
    for line in ["30 hooks that", "get coaches"]:
        c.drawString(M, y, line)
        y -= 54
    c.setFillColor(ORANGE)
    c.drawString(M, y, "DMs.")
    c.setFillColor(PAPER)
    c.setFont("Helvetica", 14)
    y -= 50
    for line in wrap(c, "Fill-in-the-blank opening lines for coaches, consultants and experts, sorted by the job they do, with notes on when to use each one.", "Helvetica", 14, W - 2 * M - 80):
        c.drawString(M, y, line)
        y -= 20
    for i, col in enumerate(COLORS[:5]):
        c.setFillColor(col)
        c.rect(i * W / 5, 0, W / 5, 10, fill=1, stroke=0)


def how_to(c):
    c.setFillColor(PAPER)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    header_bar(c, "How to use this guide")
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 26)
    c.drawString(M, H - 110, "The first 3 seconds decide")
    c.drawString(M, H - 142, "everything else.")
    rules = [
        ("Write the hook last.", "Record or draft the whole idea first, then pull its strongest line to the front."),
        ("Say it in the first second.", "No \"hey guys\", no logo intro. First frame, first word."),
        ("Put it on screen too.", "Most people watch on mute. The hook should work as text alone."),
        ("Pay it off within 10 seconds.", "A hook is a promise. Break it and people stop trusting your next one."),
        ("Be specific.", "\"Coaches\" is vague. \"Career coaches with full-time jobs\" stops the right person."),
        ("Test 2–3 hooks per idea.", "Same video, different first line. Keep what wins and learn why."),
    ]
    y = H - 200
    for i, (title, body) in enumerate(rules, 1):
        c.setFillColor(ORANGE)
        c.setFont("Courier-Bold", 11)
        c.drawString(M, y, f"{i:02d}")
        c.setFillColor(INK)
        c.setFont("Helvetica-Bold", 14)
        c.drawString(M + 36, y, title)
        c.setFont("Helvetica", 11.5)
        c.setFillColor(HexColor("#2B2C30"))
        yy = y - 18
        for line in wrap(c, body, "Helvetica", 11.5, W - 2 * M - 36):
            c.drawString(M + 36, yy, line)
            yy -= 15
        y = yy - 22
    footer(c, 2)


def hook_page(c, idx, category, intro, hooks, color, start_no, page):
    c.setFillColor(PAPER)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    header_bar(c, f"{idx:02d} / {category}")
    c.setFillColor(color)
    c.rect(M, H - 100, 10, 34, fill=1, stroke=0)
    c.setFillColor(INK)
    c.setFont("Helvetica-Bold", 28)
    c.drawString(M + 22, H - 90, f"{category} hooks")
    c.setFont("Helvetica", 12)
    c.setFillColor(MUTED)
    c.drawString(M + 22, H - 108, intro)

    y = H - 150
    for n, (hook, note) in enumerate(hooks, start_no):
        lines = wrap(c, hook, "Helvetica-Bold", 14, W - 2 * M - 50)
        box_h = 22 + len(lines) * 18 + 20
        c.setFillColor(HexColor("#FBF8F2"))
        c.setStrokeColor(HexColor("#DCD5C7"))
        c.roundRect(M, y - box_h, W - 2 * M, box_h, 6, fill=1, stroke=1)
        c.setFillColor(ORANGE)
        c.setFont("Courier-Bold", 11)
        c.drawString(M + 14, y - 26, f"{n:02d}")
        c.setFillColor(INK)
        c.setFont("Helvetica-Bold", 14)
        yy = y - 26
        for line in lines:
            c.drawString(M + 50, yy, line)
            yy -= 18
        c.setFillColor(MUTED)
        c.setFont("Courier", 9)
        c.drawString(M + 50, yy - 2, ("USE WHEN: " + note).upper()[:95])
        y -= box_h + 12
    footer(c, page)


def closing(c, page):
    c.setFillColor(INK)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(PAPER)
    c.setFont("Courier-Bold", 10)
    c.drawString(M, H - M - 10, "ERSON.STUDIO")
    c.setFont("Helvetica-Bold", 34)
    y = H / 2 + 120
    for line in ["Want these written", "for you, every week?"]:
        c.drawString(M, y, line)
        y -= 42
    c.setFont("Helvetica", 13)
    y -= 20
    body = ("Hooks are one piece. erson.studio runs the whole personal brand for coaches and experts: "
            "strategy, calendar, hooks and scripts, directed shoots, editing, posting and a monthly growth review. "
            "You show up on camera about two hours a month.")
    for line in wrap(c, body, "Helvetica", 13, W - 2 * M):
        c.drawString(M, y, line)
        y -= 19
    y -= 30
    for label, url, col in [
        ("FREE BRAND AUDIT", "www.erson.studio/contact?type=audit", ORANGE),
        ("BOOK A CALL", "www.erson.studio/contact", PAPER),
    ]:
        c.setFillColor(col)
        c.setFont("Courier-Bold", 11)
        c.drawString(M, y, label)
        c.setFont("Helvetica-Bold", 16)
        c.drawString(M, y - 22, url)
        c.linkURL("https://" + url, (M, y - 28, M + 360, y + 12), relative=0)
        y -= 70
    for i, col in enumerate(COLORS[:5]):
        c.setFillColor(col)
        c.rect(i * W / 5, 0, W / 5, 10, fill=1, stroke=0)
    c.setFillColor(MUTED)
    c.setFont("Courier", 8)
    c.drawString(M, 30, f"© erson.studio · {page:02d}")


def main():
    c = canvas.Canvas(OUT, pagesize=letter)
    c.setTitle("30 Hooks That Get Coaches DMs")
    c.setAuthor("erson.studio")
    c.setSubject("Fill-in-the-blank short-form video hooks for coaches, consultants and experts")
    cover(c); c.showPage()
    how_to(c); c.showPage()
    n, page = 1, 3
    for i, (cat, intro, hooks) in enumerate(HOOKS, 1):
        hook_page(c, i, cat, intro, hooks, COLORS[i - 1], n, page)
        c.showPage()
        n += len(hooks)
        page += 1
    closing(c, page); c.showPage()
    c.save()
    print("wrote", OUT)


if __name__ == "__main__":
    main()
