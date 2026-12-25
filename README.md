# Governance Assessment Toolkit | مختبر الحوكمة المؤسسية

أداة عربية وإنجليزية لمراجعة إجراء حكومي واحد. افتح index.html في المتصفح، ثم اختر «تجربة حالة حكومية» أو أجب عن الأسئلة استنادًا إلى سجلات الأشهر الثلاثة الماضية. لتجربة أكثر دقة، قارن إجابات إدارتين عن الإجراء نفسه بصورة مستقلة. لا تدخل بيانات سرية. لا ترسل الأداة الإجابات إلى خادم. تحديث الصفحة يمسحها.

## Quick start
Open index.html locally in a modern browser. Switch languages with the header button. Use Print report to retain a copy where browser printing is available. No installation or dependencies. Run `node test.cjs` from the same folder to test scoring and template rendering with a minimal simulated DOM.

## Method
15 items in five areas. Within each area, the first two items score Yes/Partly/No as 2/1/0. The third describes a problem and reverses that scale. Skipped and unknown answers suppress their area score and the total. Scores are equally weighted. Zero-point items appear first, then partial practices, then evidence gaps. Priority reflects practice gaps only. Risk, costs and legal compliance need separate review.

Yes/Yes review pairs (one-based): 1+3, 4+6, 8+9, 10+12, 13+15. Flags do not deduct points. They can reflect different definitions, periods, or gaps between written procedure and practice. Inspect records before drawing conclusions.

## Fictional municipal permit example
Expected section points: 2, 5, 1, 2, 2. Total 12/30. Three pairs prompt review: roles, completion metrics, escalation. No data from a real agency. No adoption or validation is claimed.

## Limitations
Experimental self-assessment. No empirical calibration, certification or official endorsement. Do not rank agencies using these scores. Before operational use, pilot with independent reviewers, check agreement and revise ambiguous items.
