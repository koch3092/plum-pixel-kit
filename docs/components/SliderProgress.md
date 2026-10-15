# Slider · Progress

**安装** `npx shadcn add @plum/slider @plum/progress`

**Slider**：已选段是 24px 高的主色粗条，没选的部分是 8px 细轨；圆钮 24px 纸色、3px 主色圈（daisyUI range 的样子）。

**Progress**：8px，底是 20% 墨。倒计时、灰度比例、风险分都用它；要换颜色给 `className="**:data-[slot=progress-indicator]:bg-(--pp-warning)"`。

**规则**：进度条旁边写出数字（“30%”“剩余 7 秒”），颜色只是辅助。
