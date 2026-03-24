import type { FormSchemaGetter } from '#/adapter/form';
import type { VxeGridProps } from '#/adapter/vxe-table';

/** 查询表单 */
export const querySchema: FormSchemaGetter = () => [
  {
    component: 'Input',
    fieldName: 'recipeId',
    label: '菜谱ID',
  },
  {
    component: 'Input',
    fieldName: 'stepNum',
    label: '步骤序号(1, 2, 3...)',
  },
  {
    component: 'Input',
    fieldName: 'instruction',
    label: '步骤详细操作说明',
  },
  {
    component: 'Input',
    fieldName: 'mediaUrl',
    label: '步骤配图/视频URL',
  },
  {
    component: 'Input',
    fieldName: 'machineCmd',
    label: '智能硬件指令代码(可选,如下发给炒菜机)',
  },
];

/** 表格列配置 */
export const columns: VxeGridProps['columns'] = [
  { type: 'checkbox', width: 60 },
  {
    title: '步骤ID',
    field: 'stepId',
  },
  {
    title: '菜谱ID',
    field: 'recipeId',
  },
  {
    title: '步骤序号(1, 2, 3...)',
    field: 'stepNum',
  },
  {
    title: '步骤详细操作说明',
    field: 'instruction',
  },
  {
    title: '步骤配图/视频URL',
    field: 'mediaUrl',
  },
  {
    title: '智能硬件指令代码(可选,如下发给炒菜机)',
    field: 'machineCmd',
  },
  {
    title: '火候/时间控制备注',
    field: 'remark',
  },
  {
    field: 'action',
    fixed: 'right',
    slots: { default: 'action' },
    title: '操作',
    resizable: false,
    width: 'auto',
  },
];

/** 弹窗表单 */
export const modalSchema: FormSchemaGetter = () => [
  {
    label: '主键',
    fieldName: 'stepId',
    component: 'Input',
    dependencies: {
      show: () => false,
      triggerFields: [''],
    },
  },
  {
    label: '菜谱ID',
    fieldName: 'recipeId',
    component: 'Input',
    rules: 'required',
  },
  {
    label: '步骤序号(1, 2, 3...)',
    fieldName: 'stepNum',
    component: 'Input',
    rules: 'required',
  },
  {
    label: '步骤详细操作说明',
    fieldName: 'instruction',
    component: 'Textarea',
    rules: 'required',
  },
  {
    label: '步骤配图/视频URL',
    fieldName: 'mediaUrl',
    component: 'ImageUpload',
  },
  {
    label: '智能硬件指令代码(可选,如下发给炒菜机)',
    fieldName: 'machineCmd',
    component: 'Textarea',
  },
  {
    label: '火候/时间控制备注',
    fieldName: 'remark',
    component: 'Textarea',
  },
];
