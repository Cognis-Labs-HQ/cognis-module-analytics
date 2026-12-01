# エラーログのハードコードを検査

**機能ブランチ:** fix-diagnostic-event-review

## プルリクエストで新しいエラーログを検査

自動検査で、文章を直接記述した新しいエラーおよび致命的エラーのログを検出します。診断には安定したイベント ID と構造化されたメタデータを使用します。

## 診断ログ検査を更新

ログメッセージとロガーの別名を、それぞれのスコープ内で解決します。Git やチェックアウトの履歴が利用できない場合は、CI が比較の省略を通知し、ビルドを続行します。

## コミット

- [56cd980](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/56cd9808064ef7103c385448bd985be4b42c3ac6)
- [7e44a01](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/7e44a010435f62f447a272ac7f78cf393a9a485a)
