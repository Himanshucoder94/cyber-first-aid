# Phase 1 Acceptance Tests

| Test ID | Scenario | Steps | Expected result | Actual result | Pass/fail | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| P1-001 | Landing page primary flow | Open `/`, select "I May Have Been Scammed". | Questionnaire opens. |  |  |  |
| P1-002 | Coming-soon secondary flow | Open `/`, select "Check Something Suspicious". | Coming-next-phase state appears. |  |  |  |
| P1-003 | Immediate money warning | In questionnaire, answer Yes to "Did you transfer money?" | Urgent warning appears before all questions are complete. |  |  |  |
| P1-004 | OTP warning | Answer Yes to "Did you share an OTP?" | Urgent warning appears and routing shows OTP playbook. |  |  |  |
| P1-005 | Remote access priority | Answer Yes to money, OTP and remote access. | Current routing selects remote-access playbook. |  |  |  |
| P1-006 | Action plan top three | Complete questionnaire and open action plan. | Page shows "Do these three things now" and three highest-priority actions. |  |  |  |
| P1-007 | Action completion | Mark an action complete. | Action changes to completed state locally. |  |  |  |
| P1-008 | Refresh limitation | Mark an action complete, refresh the page. | Completion resets and local-state limitation is communicated. |  |  |  |
| P1-009 | Incident history | Open `/dashboard/history`. | Local demo incidents are listed and labelled as demo data. |  |  |  |
| P1-010 | Invalid incident ID | Open `/dashboard/incidents/not-real/actions`. | Clear local incident not found state appears with next-step links. |  |  |  |
| P1-011 | 320-pixel width | Test core flow at 320px viewport. | Text and controls remain readable without horizontal scrolling. |  |  |  |
| P1-012 | Keyboard navigation | Use Tab, Enter and Space through questionnaire and actions. | Interactive elements are reachable and operable. |  |  |  |
| P1-013 | Focus movement | Move forward and backward between questionnaire questions. | Focus moves to the new question heading. |  |  |  |
| P1-014 | Empty history component | Render history with no incidents. | Empty state explains how to start and that data is local. |  |  |  |
| P1-015 | Mocked scope clarity | Review landing, dashboard, questionnaire, action plan and docs. | User can see what is local demo or mocked. |  |  |  |
