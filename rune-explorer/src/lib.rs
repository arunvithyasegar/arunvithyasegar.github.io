//! Optional, self-contained Rune explorer for the portfolio's public case studies.
//! The website's HTML case-study links stay available independently of this application.
#![forbid(unsafe_code)]

use rune::tok::{self, type_};
use rune::{AppSpec, Cx, El, LiveRegion, TextStyle, Tx, col, el, hex, row, text};

pub struct Work {
    key: &'static str,
    category: &'static str,
    scope: &'static str,
    path: &'static str,
    title: &'static str,
    evidence: &'static str,
    limit: &'static str,
}

const WORK: [Work; 3] = [
    Work {
        key: "incubation",
        category: "Incubation",
        scope: "30-day SLA target",
        path: "../case-studies/startup-kpi-dashboard/",
        title: "Track incubation decisions",
        evidence: "Deadline indicators, application owners and next actions in a monthly reporting workflow.",
        limit: "Defined target, not measured turnaround reduction.",
    },
    Work {
        key: "research",
        category: "Research",
        scope: "309 sector folders",
        path: "../case-studies/mca-startup-intelligence/",
        title: "Organise company intelligence",
        evidence: "Structured company records, prioritisation fields and outreach drafts by sector.",
        limit: "Contact enrichment is incomplete; no campaign results are claimed.",
    },
    Work {
        key: "reporting",
        category: "Reporting",
        scope: "ETM 2026 & NIRF",
        path: "../case-studies/programme-impact-reporting/",
        title: "Make programme evidence usable",
        evidence: "Prepared an event impact report and structured institutional data collection.",
        limit: "Potential opportunities are not completed pilots or commercial outcomes.",
    },
];

#[derive(Default)]
struct State {
    selection: usize,
}

fn select_button(index: usize, state: &State, dark: bool) -> El {
    let work = &WORK[index];
    let t = tok::theme(dark);
    let active = index == state.selection;
    el().key(work.key)
        .role("button")
        .label(format!(
            "{}{}",
            work.category,
            if active { ", selected" } else { "" }
        ))
        .focusable(true)
        .h(48.0)
        .grow(1.0)
        .center()
        .radius(8.0)
        .fill(if active {
            hex("#175bc1").expect("blue")
        } else {
            t.control_off
        })
        .child(
            text(work.category)
                .font(TextStyle::new(14.0, 600.0))
                .color(if active { t.indicator } else { t.text }),
        )
        .on_press(move |s: &mut State, tx: &mut Tx| {
            s.selection = index;
            tx.announce(
                format!("{}: {}", WORK[index].category, WORK[index].scope),
                LiveRegion::Polite,
            );
        })
}

fn view(state: &State, cx: &mut Cx<State>) -> El {
    let dark = cx.system_dark();
    let t = tok::theme(dark);
    let work = &WORK[state.selection];
    let width = cx.window_width();
    let mut controls = if width < 420.0 { col() } else { row() };
    controls = controls.w_full().gap(8.0);
    for i in 0..WORK.len() {
        controls = controls.child(select_button(i, state, dark));
    }
    col()
        .key("explorer")
        .w_full()
        .padding(18.0)
        .gap(16.0)
        .fill(t.bg)
        .child(
            text("WORK EXPLORER")
                .font(type_::LABEL)
                .color(t.text_secondary),
        )
        .child(controls)
        .child(
            col()
                .key("evidence-card")
                .w_full()
                .padding(16.0)
                .radius(12.0)
                .fill(t.card)
                .gap(12.0)
                .child(
                    text(work.scope)
                        .key("scope")
                        .font(TextStyle::new(24.0, 700.0))
                        .color(t.text)
                        .w_full()
                        .wrap(),
                )
                .child(
                    text(work.title)
                        .key("title")
                        .font(TextStyle::new(20.0, 600.0))
                        .color(t.text)
                        .w_full()
                        .wrap(),
                )
                .child(
                    text(work.evidence)
                        .key("evidence")
                        .font(TextStyle::new(16.0, 400.0))
                        .color(t.text)
                        .w_full()
                        .wrap(),
                )
                .child(
                    text(work.limit)
                        .key("limit")
                        .font(TextStyle::new(14.0, 400.0))
                        .color(t.text_secondary)
                        .w_full()
                        .wrap(),
                )
                .child(
                    el().key("read-case")
                        .role("button")
                        .label("Read full case study")
                        .focusable(true)
                        .h(48.0)
                        .center()
                        .radius(8.0)
                        .fill(t.control_off)
                        .child(
                            text("Read full case study →")
                                .font(type_::LABEL)
                                .color(t.text),
                        )
                        .on_press(|s: &mut State, tx: &mut Tx| {
                            let _ = tx.open_url_same_tab(WORK[s.selection].path);
                        }),
                ),
        )
        .child(
            text(
                "Select a focus to compare the work. Read the full case studies on the main site.",
            )
            .font(TextStyle::new(14.0, 400.0))
            .color(t.text_secondary)
            .w_full()
            .wrap(),
        )
}

#[cfg_attr(target_arch = "wasm32", wasm_bindgen::prelude::wasm_bindgen(start))]
pub fn start() {
    rune::App::new(AppSpec::new(
        "Portfolio work explorer",
        (640.0, 600.0),
        State::default,
        view,
    ))
    .canvas_id("rune-portfolio")
    .fit_content_height()
    .run();
}

#[cfg(test)]
mod tests {
    use super::*;
    use rune::{Env, Runtime};

    #[test]
    fn selecting_categories_updates_the_evidence() {
        for width in [320.0, 640.0] {
            let env = Env {
                system_dark: true,
                scale: 1.0,
            };
            let mut rt = Runtime::new(State::default(), view, (width, 600.0), env);
            rt.frame(0.0);
            for (index, work) in WORK.iter().enumerate() {
                let (x, y) = rt.find(work.key).expect("category button");
                rt.pointer_down(x, y);
                rt.pointer_up(x, y);
                rt.frame(1.0 / 60.0);
                assert_eq!(rt.state.selection, index);
                assert!(rt.find("scope").is_some());
                assert!(rt.find("evidence").is_some());
            }
        }
    }
}
